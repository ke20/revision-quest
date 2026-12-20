<?php

declare(strict_types=1);

namespace App\Infrastructure\Console;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Account\AcceptPrivacy\AcceptPrivacyInput;
use App\Application\Command\Account\ChooseRole\ChooseRoleInput;
use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Command\Classroom\JoinClassroom\JoinClassroomInput;
use App\Application\Command\Device\CreateClassPostCode\CreateClassPostCodeInput;
use App\Application\Command\Device\CreateLoginCard\CreateLoginCardInput;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Device\PrepareClassPost\PrepareClassPostInput;
use App\Application\Command\Device\UnlockClassPupil\UnlockClassPupilInput;
use App\Application\Command\Family\AcceptInvitation\AcceptInvitationInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\InviteGuardian\InviteGuardianInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Command\Grade\AddGrade\AddGradeInput;
use App\Application\Command\Grade\SetReportAverage\SetReportAverageInput;
use App\Application\Command\Progress\RecordEvents\EventInput;
use App\Application\Command\Progress\RecordEvents\RecordEventsInput;
use App\Application\Command\Sync\PutSave\PutSaveInput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Classroom\ListClassrooms\ListClassroomsInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\DeviceRepository;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Grade\Day;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Domain\Grade\SchoolYear;
use App\Domain\Progress\EventId;
use App\Domain\Shared\Email;
use App\Domain\Sync\SaveData;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Security\AdultUserProvider;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\MockClock;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Attribute\Option;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\DependencyInjection\Attribute\When;
use Symfony\Component\Routing\RouterInterface;
use Symfony\Component\Security\Http\LoginLink\LoginLinkHandlerInterface;

/**
 * Des comptes d'exemple connus, pour essayer l'espace adulte à la main (jamais en production) : un enseignant et ses
 * deux classes, un parent et ses deux enfants (code, appareil, sauvegarde, sessions et erreurs des 30 derniers jours)
 * plus Lou en CP (code en images, sans classe ni partie), une carte de connexion par enfant de ce parent, un deuxième
 * parent, et d'autres familles dont les enfants remplissent les classes ; un poste de classe qui porte
 * les deux classes, où Jade est bloquée (5 codes faux) ; des notes pour Maëlle (4e). Tout passe par les vrais cas d'usage. Rejouable : les comptes d'exemple sont supprimés puis recréés. La progression vient de dev-seed.json, tiré
 * une fois des vrais packs (chapitres, mondes, UUID d'exercices) ; les autres élèves en sont des variantes.
 *
 * @phpstan-type EventData array{daysAgo: int, minute: int, type: string, pack: string, exercise?: string, given?: string, world?: string, seconds?: int, answered?: int, correct?: int}
 * @phpstan-type WorldData array{id: string, stars: int, accuracy: float, completed: bool}
 * @phpstan-type ChildData array{key: string, email: string, pseudo: string, level: string, avatar: string, pin: string, device: string, packs: list<array{path: string, worlds: list<WorldData>}>, events: list<EventData>}
 */
#[When(env: 'dev')]
#[When(env: 'test')]
#[AsCommand(name: 'app:dev:seed', description: 'Crée les comptes d\'exemple (dev) et affiche leurs liens de connexion')]
final readonly class DevSeedCommand
{
    public const string TEACHER = 'enseignante@example.org';
    public const string PARENT = 'maman@example.org';
    public const string SECOND_PARENT = 'papa@example.org';
    /** Les parents des autres élèves des classes (initiales différentes : leurs adresses masquées se distinguent). */
    public const array OTHER_PARENTS = ['nadia@example.org', 'omar@example.org', 'ines@example.org'];
    /** Dans l'ordre de suppression : les parents d'abord (leurs enfants partent), puis l'enseignant (classes vides, aucun e-mail). */
    public const array ACCOUNTS = [self::PARENT, self::SECOND_PARENT, ...self::OTHER_PARENTS, self::TEACHER];

    /** Les classes de l'enseignant : nom => matières (null : toutes). */
    private const array CLASSROOMS = ['CM2 B' => null, '4e A — anglais' => [Subject::Anglais]];
    /** L'enfant => [classe, nom vu par l'enseignant]. */
    private const array MEMBERSHIPS = ['leo' => ['CM2 B', 'Léo B.'], 'maelle' => ['4e A — anglais', 'Maëlle D.']];
    /** Rattachés il y a 35 jours : avant tous leurs événements, que l'enseignant voit donc tous. */
    private const int JOINED_DAYS_AGO = 35;

    /**
     * Les autres élèves : pseudo => [parent, modèle (enfant de dev-seed.json), classe, nom vu par l'enseignant, il y a
     * combien de jours rattaché, réussite (1 : comme le modèle), une erreur du modèle gardée sur combien, code, avatar].
     * Adam est rattaché depuis 10 jours seulement (ses parties d'avant n'apparaissent pas à l'enseignant).
     */
    private const array PUPILS = [
        'Jade' => ['nadia@example.org', 'leo', 'CM2 B', 'Jade L.', 35, 1.15, 3, '7391', '🐼'],
        'Hugo' => ['nadia@example.org', 'leo', 'CM2 B', 'Hugo M.', 35, 0.6, 1, '5064', '🐯'],
        'Lina' => ['omar@example.org', 'leo', 'CM2 B', 'Lina R.', 35, 0.9, 2, '8253', '🦄'],
        'Adam' => ['omar@example.org', 'leo', 'CM2 B', 'Adam T.', 10, 0.85, 2, '6417', '🐸'],
        'Chloé' => ['ines@example.org', 'leo', 'CM2 B', 'Chloé P.', 35, 1.1, 4, '9372', '🐙'],
        'Nathan' => ['ines@example.org', 'leo', 'CM2 B', 'Nathan G.', 35, 1.0, 1, '3958', '🦖'],
        'Sami' => ['nadia@example.org', 'maelle', '4e A — anglais', 'Sami K.', 35, 0.65, 1, 'chat73', '🐨'],
        'Emma' => ['omar@example.org', 'maelle', '4e A — anglais', 'Emma V.', 35, 1.1, 3, 'velo58', '🐱'],
        'Yanis' => ['ines@example.org', 'maelle', '4e A — anglais', 'Yanis D.', 35, 0.9, 2, 'pomme24', '🐶'],
    ];
    /** L'enfant de CP de maman@ (code en images), sans classe ni partie : pseudo => [avatar, code]. */
    private const array YOUNG = ['Lou' => ['🐱', '🦁🚀']];
    /** Pas encore joué : ni appareil, ni sauvegarde, ni événement. */
    private const array NOT_PLAYED_YET = ['Nathan'];
    /** Le poste de classe d'exemple, qui porte les deux classes. */
    private const string POST = 'Salle info, poste 1';
    /** Bloqué sur les postes de sa classe (5 codes faux), pour essayer le déblocage par l'enseignant. */
    private const string BLOCKED = 'Jade';
    /** L'enfant qui a des notes. */
    private const string GRADED = 'maelle';
    /**
     * Ses notes : matière => [il y a combien de jours, note, barème, coefficient, moyenne de la classe, intitulé]. Les
     * maths montent, l'anglais baisse, le français reste stable.
     */
    private const array GRADES = [
        'maths' => [
            [98, 9, 20, 1, 10.5, 'Nombres relatifs'], [84, 10, 20, 1, 11, null], [63, 11.5, 20, 2, 11, 'Contrôle des fractions'],
            [42, 6, 10, 1, 5.5, 'Interrogation'], [21, 14, 20, 2, 11.5, 'Contrôle du théorème de Pythagore'], [6, 15.5, 20, 1, 12, null],
        ],
        'francais' => [[95, 13, 20, 1, 12, 'Dictée'], [70, 12.5, 20, 2, 11.5, 'Rédaction'], [45, 13.5, 20, 1, null, null], [28, 13, 20, 1, 12.5, 'Dictée'], [9, 12.5, 20, 2, 11, 'Lecture']],
        'anglais' => [[90, 17, 20, 1, 13, 'Vocabulary'], [66, 16, 20, 1, 12.5, null], [40, 14, 20, 2, 12, 'Present perfect'], [24, 12, 20, 1, 12, null], [5, 11.5, 20, 1, 11.5, 'Irregular verbs']],
        'svt' => [[80, 15, 20, 1, 12, 'La digestion'], [30, 16, 20, 1, 13, null]],
        'eps' => [[50, 17, 20, 1, null, 'Demi-fond']],
    ];

    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private AdultRepository $adults,
        private ChildRepository $children,
        private DeviceRepository $devices,
        private ClassroomRepository $classrooms,
        private EntityManagerInterface $entityManager,
        private ContractSchema $schema,
        private AdultUserProvider $users,
        // celui du pare-feu main : sans requête, le gestionnaire par défaut ne sait pas lequel prendre
        #[Autowire(service: 'security.authenticator.login_link_handler.main')]
        private LoginLinkHandlerInterface $loginLinks,
        private RouterInterface $router,
    ) {
    }

    public function __invoke(
        SymfonyStyle $io,
        #[Option(description: 'Seulement de nouveaux liens de connexion et de nouvelles cartes, sans rien recréer')]
        bool $links = false,
    ): int {
        if ($links) {
            $this->printLinks($io);

            return Command::SUCCESS;
        }

        $this->reset();
        $seed = $this->seed();

        $io->title('Comptes d\'exemple');
        $io->table(['Enfant', 'Niveau', 'Code de l\'enfant', 'Parents', 'Classe (nom vu par l\'enseignant)'], array_map(
            static fn (array $child): array => [$child['pseudo'], $child['level'], $child['pin'], $child['parents'], $child['classroom']],
            $seed['children'],
        ));
        $io->table(['Classe de '.self::TEACHER, 'Code pour les parents'], array_map(
            static fn (string $name, string $code): array => [$name, substr($code, 0, 3).'-'.substr($code, 3)],
            array_keys($seed['classrooms']),
            $seed['classrooms'],
        ));
        $io->text('Lou (CP) a un code en images, sans classe ni partie.');
        $io->text(\sprintf('Poste de classe « %s » (les deux classes) ; %s y est bloquée (5 codes faux).', self::POST, self::BLOCKED));
        $io->text('Maëlle (4e) a des notes : maths en hausse, anglais en baisse, une moyenne du bulletin en maths.');
        $this->printLinks($io);

        return Command::SUCCESS;
    }

    private function printLinks(SymfonyStyle $io): void
    {
        $rows = [];
        foreach ([self::TEACHER, self::PARENT, self::SECOND_PARENT] as $email) {
            if (!$this->adults->findByEmail(Email::fromString($email)) instanceof Adult) {
                $io->warning(\sprintf('%s n\'existe pas : lancez d\'abord la commande sans --links.', $email));

                continue;
            }
            $rows[] = [$email, $this->loginLinks->createLoginLink($this->users->loadUserByIdentifier($email))->getUrl()];
        }
        $io->table(['Compte', 'Lien de connexion (10 min, une seule fois)'], $rows);
        $teacher = $this->adults->findByEmail(Email::fromString(self::TEACHER));
        if ($teacher instanceof Adult) {
            $io->table(['Préparer ce navigateur comme poste de', 'Code de poste (10 min, une seule fois)'], array_map(
                fn (ClassroomOutput $classroom): array => [$classroom->name, $this->postCode($teacher->id(), ClassroomId::fromString($classroom->id))],
                $this->queryBus->ask(new ListClassroomsInput($teacher->id()))->classrooms,
            ));
        }
        $this->printCards($io);
        $io->note('Deux comptes en même temps : deux navigateurs, ou une fenêtre privée. Nouveaux liens, codes et cartes : --links.');
    }

    /**
     * Une nouvelle carte de connexion pour chaque enfant de maman@ (l'ancienne est désactivée) : son code à taper dans le
     * jeu, et le lien de son QR code.
     */
    private function printCards(SymfonyStyle $io): void
    {
        $parent = $this->adults->findByEmail(Email::fromString(self::PARENT));
        if (!$parent instanceof Adult) {
            return;
        }
        $context = $this->router->getContext();
        $origin = $context->getScheme().'://'.$context->getHost();
        $rows = [];
        foreach ($this->children->findByGuardian($parent->id()) as $child) {
            $card = $this->commandBus->dispatch(new CreateLoginCardInput($parent->id(), $child->id()));
            $rows[] = [$child->pseudo()->value, substr($card->code, 0, 4).'-'.substr($card->code, 4), $origin.'/#carte='.$card->secret];
        }
        $io->table(['Carte de connexion de', 'Code à taper dans le jeu', 'Lien du QR code'], $rows);
    }

    /**
     * Supprime les comptes d'exemple et ce qui leur appartient. Les appareils des enfants d'exemple partent d'abord :
     * sinon ils resteraient sans enfant jusqu'à la purge de nuit (app:purge-expired).
     */
    private function reset(): void
    {
        // chaque cas d'usage part d'un gestionnaire vide, comme une requête : une entité gardée d'avant (la progression
        // d'un enfant supprimé) ferait échouer l'écriture suivante
        $this->entityManager->clear();
        $adultIds = [];
        foreach (self::ACCOUNTS as $email) {
            $adult = $this->adults->findByEmail(Email::fromString($email));
            if ($adult instanceof Adult) {
                $adultIds[] = $adult->id();
            }
        }
        $this->entityManager->wrapInTransaction(function () use ($adultIds): void {
            $childIds = [];
            foreach ($adultIds as $adultId) {
                foreach ($this->children->findByGuardian($adultId) as $child) {
                    $childIds[$child->id()->value] = $child->id();
                }
            }
            // les postes des classes d'exemple
            foreach ($adultIds as $adultId) {
                foreach ($this->classrooms->findByTeacher($adultId) as $classroom) {
                    foreach ($this->devices->findClassroomLinks($classroom->id()) as $link) {
                        $this->devices->remove($link->device());
                    }
                }
            }
            foreach ($childIds as $childId) {
                foreach ($this->devices->findByChild($childId) as $device) {
                    $others = array_filter($device->children(), static fn (Child $child): bool => !isset($childIds[$child->id()->value]));
                    if ([] === $others) {
                        $this->devices->remove($device);
                    }
                }
            }
        });
        $this->entityManager->clear();
        foreach ($adultIds as $adultId) {
            $this->commandBus->dispatch(new DeleteAccountInput($adultId));
        }
        $this->entityManager->clear();
    }

    /**
     * @return array{children: list<array{pseudo: string, level: string, pin: string, parents: string, classroom: string}>, classrooms: array<string, string>}
     */
    private function seed(): array
    {
        $teacher = $this->account(self::TEACHER, Role::Teacher);
        $parents = [self::PARENT => $this->account(self::PARENT, Role::Parent)];
        $secondParent = $this->account(self::SECOND_PARENT, Role::Parent);
        foreach (self::OTHER_PARENTS as $email) {
            $parents[$email] = $this->account($email, Role::Parent);
        }

        foreach (self::CLASSROOMS as $name => $subjects) {
            $this->commandBus->dispatch(new CreateClassroomInput($teacher, ClassroomName::fromString($name), $subjects));
        }
        $codes = [];
        $classroomIds = [];
        foreach ($this->queryBus->ask(new ListClassroomsInput($teacher))->classrooms as $classroom) {
            $codes[$classroom->name] = $classroom->joinCode;
            $classroomIds[$classroom->name] = ClassroomId::fromString($classroom->id);
        }

        $children = [];
        $templates = [];
        foreach ($this->data()['children'] as $data) {
            $templates[$data['key']] = $data;
            $isLeo = 'leo' === $data['key'];
            [$classroom, $displayName] = self::MEMBERSHIPS[$data['key']];
            $childId = $this->child($parents[self::PARENT], $data, $codes[$classroom], $displayName, self::JOINED_DAYS_AGO, $isLeo ? $secondParent : null);
            if (self::GRADED === $data['key']) {
                $this->grades($parents[self::PARENT], $childId);
            }
            $children[] = [
                'pseudo' => $data['pseudo'],
                'level' => $data['level'],
                'pin' => $data['pin'],
                'parents' => self::PARENT.($isLeo ? ', '.self::SECOND_PARENT : ''),
                'classroom' => $classroom.' ('.$displayName.')',
            ];
        }
        foreach (self::YOUNG as $pseudo => [$avatar, $pin]) {
            $childId = $this->commandBus->dispatch(new CreateChildInput($parents[self::PARENT], Pseudo::fromString($pseudo), Level::Cp, Avatar::fromString($avatar)))->childId;
            $this->commandBus->dispatch(new SetChildPinInput($parents[self::PARENT], $childId, $pin));
            $children[] = ['pseudo' => $pseudo, 'level' => Level::Cp->value, 'pin' => $pin, 'parents' => self::PARENT, 'classroom' => '—'];
        }
        foreach (self::PUPILS as $pseudo => [$parent, $template, $classroom, $displayName, $joinedDaysAgo, $skill, $keepEvery, $pin, $avatar]) {
            $data = [
                ...$this->vary($templates[$template], $skill, $keepEvery, \strlen($pseudo)),
                'key' => $pseudo,
                'email' => $parent,
                'pseudo' => $pseudo,
                'avatar' => $avatar,
                'pin' => $pin,
                'device' => 'Tablette de '.$pseudo,
            ];
            if (\in_array($pseudo, self::NOT_PLAYED_YET, true)) {
                $data['packs'] = [];
                $data['events'] = [];
            }
            $childId = $this->child($parents[$parent], $data, $codes[$classroom], $displayName, $joinedDaysAgo);
            if (self::BLOCKED === $pseudo) {
                $blocked = [$classroomIds[$classroom], $childId];
            }
            $children[] = [
                'pseudo' => $pseudo,
                'level' => $data['level'],
                'pin' => $pin,
                'parents' => $parent,
                'classroom' => $classroom.' ('.$displayName.')',
            ];
        }

        $this->preparePost($teacher, array_values($classroomIds), ...($blocked ?? throw new \LogicException('No blocked pupil.')));

        return ['children' => $children, 'classrooms' => $codes];
    }

    /**
     * Le poste de classe d'exemple : il porte les classes, puis un élève y tape 5 codes faux et se trouve bloqué (ses
     * parents reçoivent l'e-mail, dans Mailpit).
     *
     * @param list<ClassroomId> $classroomIds
     */
    private function preparePost(AdultId $teacher, array $classroomIds, ClassroomId $blockedIn, ChildId $blocked): void
    {
        $key = null;
        foreach ($classroomIds as $classroomId) {
            $key = $this->commandBus->dispatch(new PrepareClassPostInput($this->postCode($teacher, $classroomId), $key, DeviceLabel::fromString(self::POST)))->deviceKey;
        }
        if (!$key instanceof DeviceKey) {
            throw new \LogicException('No classroom for the post.');
        }
        for ($i = 0; $i < 5; ++$i) {
            $this->commandBus->dispatch(new UnlockClassPupilInput($key, $blockedIn, $blocked, '1111'));
        }
    }

    /**
     * Les notes d'un enfant (GRADES), et la moyenne du bulletin de maths au premier trimestre de l'année en cours.
     */
    private function grades(AdultId $parent, ChildId $childId): void
    {
        $today = Clock::get()->now();
        foreach (self::GRADES as $subject => $grades) {
            foreach ($grades as [$daysAgo, $value, $outOf, $coefficient, $classAverage, $label]) {
                $this->commandBus->dispatch(new AddGradeInput(
                    $parent,
                    $childId,
                    GradeSubject::from($subject),
                    Day::fromDate($today->modify(\sprintf('-%d days', $daysAgo))->setTimezone(new \DateTimeZone(Day::TIMEZONE))),
                    Mark::of($value, $outOf, $coefficient, $classAverage),
                    null === $label ? null : GradeLabel::fromString($label),
                ));
            }
        }
        $this->commandBus->dispatch(new SetReportAverageInput($parent, $childId, SchoolYear::current(), 1, GradeSubject::Maths, Mark::of(11.25, Mark::TWENTY, 1.0, 11.5)));
    }

    private function postCode(AdultId $teacher, ClassroomId $classroomId): string
    {
        $code = $this->commandBus->dispatch(new CreateClassPostCodeInput($teacher, $classroomId))->code;

        return substr($code, 0, 4).'-'.substr($code, 4);
    }

    /**
     * Crée l'enfant, choisit son code, l'invite au besoin chez un deuxième parent, le rattache à sa classe il y a
     * $joinedDaysAgo jours, puis le fait jouer s'il a des événements. Rend l'enfant.
     *
     * @param ChildData $data
     */
    private function child(AdultId $parent, array $data, string $code, string $displayName, int $joinedDaysAgo, ?AdultId $secondParent = null): ChildId
    {
        // créé avant son historique (le serveur ignore un événement daté d'avant l'enfant)
        $childId = null;
        $this->asOf(Clock::get()->now()->modify('-90 days'), function () use ($parent, $data, &$childId): void {
            $childId = $this->commandBus->dispatch(new CreateChildInput(
                $parent,
                Pseudo::fromString($data['pseudo']),
                Level::fromString($data['level']),
                Avatar::fromString($data['avatar']),
            ))->childId;
        });
        \assert($childId instanceof ChildId);
        $this->commandBus->dispatch(new SetChildPinInput($parent, $childId, $data['pin']));
        if ($secondParent instanceof AdultId) {
            $invitationId = $this->commandBus->dispatch(new InviteGuardianInput($parent, $childId, Email::fromString(self::SECOND_PARENT)))->invitationId;
            $this->commandBus->dispatch(new AcceptInvitationInput($secondParent, $invitationId));
        }
        $this->asOf(
            Clock::get()->now()->modify(\sprintf('-%d days', $joinedDaysAgo)),
            fn (): mixed => $this->commandBus->dispatch(new JoinClassroomInput($parent, $childId, JoinCode::fromString($code), DisplayName::fromString($displayName))),
        );
        if ([] !== $data['events']) {
            $this->play($parent, $childId, $data);
        }

        return $childId;
    }

    /**
     * Lance $action comme si l'on était à $moment (la date de rattachement vient de l'horloge), puis remet l'horloge.
     */
    private function asOf(\DateTimeImmutable $moment, callable $action): void
    {
        $clock = Clock::get();
        Clock::set(new MockClock($moment));
        try {
            $action();
        } finally {
            Clock::set($clock);
        }
    }

    /**
     * Une variante d'un enfant modèle : réussite multipliée par $skill (exercices justes, étoiles, précision), une
     * erreur gardée sur $keepEvery, jours décalés de $shift (au plus 30 jours en arrière).
     *
     * @param ChildData $model
     *
     * @return ChildData
     */
    private function vary(array $model, float $skill, int $keepEvery, int $shift): array
    {
        $events = [];
        $mistakes = 0;
        foreach ($model['events'] as $event) {
            if ('mistake' === $event['type'] && 0 !== $mistakes++ % $keepEvery) {
                continue;
            }
            if ('session' === $event['type'] && isset($event['answered'], $event['correct'])) {
                $event['correct'] = min($event['answered'], (int) round($event['correct'] * $skill));
            }
            $event['daysAgo'] = min(30, $event['daysAgo'] + $shift % 3);
            $events[] = $event;
        }
        $packs = array_map(static fn (array $pack): array => [
            'path' => $pack['path'],
            'worlds' => array_map(static function (array $world) use ($skill): array {
                $stars = max(0, min(5, (int) round($world['stars'] * $skill)));

                return ['id' => $world['id'], 'stars' => $stars, 'accuracy' => round(min(1.0, $world['accuracy'] * $skill), 4), 'completed' => $stars > 0];
            }, $pack['worlds']),
        ], $model['packs']);

        return [...$model, 'events' => $events, 'packs' => $packs];
    }

    private function account(string $email, Role $role): AdultId
    {
        $adultId = $this->commandBus->dispatch(new RecordLoginInput(Email::fromString($email)))->adultId;
        $this->commandBus->dispatch(new AcceptPrivacyInput($adultId));
        $this->commandBus->dispatch(new ChooseRoleInput($adultId, $role));

        return $adultId;
    }

    /**
     * Relie un appareil avec un code parent, puis envoie la sauvegarde et les événements comme le jeu.
     *
     * @param ChildData $data
     */
    private function play(AdultId $parent, ChildId $childId, array $data): void
    {
        $code = $this->commandBus->dispatch(new CreatePairingCodeInput($parent, $childId))->code;
        $paired = $this->commandBus->dispatch(PairDeviceInput::withPairingCode($code, label: DeviceLabel::fromString($data['device'])))->paired;
        if (!$paired instanceof PairedDeviceOutput) {
            throw new \LogicException('Appareil pas relié.');
        }
        $this->commandBus->dispatch(new PutSaveInput($paired->deviceKey, $childId, 0, $this->save($data)));
        $this->sendEvents($paired->deviceKey, $childId, $data['events']);
    }

    /**
     * La sauvegarde du jeu (oas/schemas/profile-save.yaml), vérifiée comme PUT /sync la vérifie.
     *
     * @param ChildData $data
     */
    private function save(array $data): SaveData
    {
        $sessions = array_values(array_filter($data['events'], static fn (array $event): bool => 'session' === $event['type']));
        $lastPlayed = [];
        $days = [];
        $correct = 0;
        foreach ($sessions as $session) {
            $at = self::at($session);
            $lastPlayed[$session['pack']] = max($lastPlayed[$session['pack']] ?? 0, $this->millis($at));
            $days[$at->format('Y-m-d')] = true;
            $correct += $session['correct'] ?? 0;
        }
        $last = $sessions[array_key_last($sessions)] ?? null;
        ksort($days);
        $createdAt = $this->millis(Clock::get()->now()->modify('-35 days'));

        $packs = new \stdClass();
        foreach ($data['packs'] as $pack) {
            $worlds = new \stdClass();
            foreach ($pack['worlds'] as $world) {
                $worlds->{$world['id']} = ['stars' => $world['stars'], 'accuracy' => $world['accuracy'], 'completed' => $world['completed']];
            }
            $packs->{$pack['path']} = ['worlds' => $worlds, 'lastPlayed' => $lastPlayed[$pack['path']] ?? $createdAt];
        }
        $save = [
            'createdAt' => $createdAt,
            'epoch' => 0,
            'settings' => [
                'pauseEvery' => 2,
                'freeMistakes' => 2,
                'animations' => 'normal',
                'difficulty' => 'normal',
                'playedWorlds' => 'open',
                'seasonal' => 'auto',
                'figureStyle' => 'classic',
                'grade' => $data['level'],
            ],
            'settingsAt' => $createdAt,
            'state' => [
                'xp' => 10 * $correct,
                'packs' => $packs,
                'badges' => ['first_step'],
                'translations' => [],
                'days' => \array_slice(array_keys($days), -60),
                'sound' => true,
                'bestCombo' => 12,
                'lastPack' => $last['pack'] ?? null,
                'correct' => $correct,
                'daily' => null,
                'dailyDone' => 0,
            ],
        ];
        $json = json_encode($save, \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_UNICODE | \JSON_UNESCAPED_SLASHES | \JSON_PRESERVE_ZERO_FRACTION);
        $violations = $this->schema->violations(json_decode($json, false, flags: \JSON_THROW_ON_ERROR), 'profile-save.yaml#/ProfileSave', 'data');
        if ([] !== $violations) {
            throw new \LogicException('Sauvegarde d\'exemple refusée par le contrat : '.json_encode($violations, \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_UNICODE));
        }

        return SaveData::fromJson($json);
    }

    /**
     * Par lots de 100, comme le jeu (EventBatch).
     *
     * @param list<EventData> $events
     */
    private function sendEvents(DeviceKey $deviceKey, ChildId $childId, array $events): void
    {
        $inputs = array_map(static fn (array $event): EventInput => 'session' === $event['type']
            ? EventInput::session(EventId::generate(), self::at($event), $event['pack'], $event['world'] ?? '', $event['seconds'] ?? 0, $event['answered'] ?? null, $event['correct'] ?? null)
            : EventInput::mistake(EventId::generate(), self::at($event), $event['pack'], $event['exercise'] ?? '', $event['given'] ?? ''), $events);
        foreach (array_chunk($inputs, 100) as $batch) {
            $this->commandBus->dispatch(new RecordEventsInput($deviceKey, $childId, $batch));
        }
    }

    /**
     * Le moment d'un événement : il y a $daysAgo jours, à $minute minutes après minuit, heure de Paris.
     *
     * @param EventData $event
     */
    private static function at(array $event): \DateTimeImmutable
    {
        return Clock::get()->now()
            ->setTimezone(new \DateTimeZone('Europe/Paris'))
            ->setTime(0, 0)
            ->modify(\sprintf('-%d days', $event['daysAgo']))
            ->modify(\sprintf('+%d minutes', $event['minute']));
    }

    private function millis(\DateTimeImmutable $date): int
    {
        return (int) $date->format('Uv');
    }

    /**
     * @return array{children: list<ChildData>}
     */
    private function data(): array
    {
        /** @var array{children: list<ChildData>} */
        return json_decode((string) file_get_contents(__DIR__.'/dev-seed.json'), true, flags: \JSON_THROW_ON_ERROR);
    }
}
