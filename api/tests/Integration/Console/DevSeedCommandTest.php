<?php

declare(strict_types=1);

namespace App\Tests\Integration\Console;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\DeviceClassroom;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Shared\Email;
use App\Infrastructure\Console\DevSeedCommand;
use App\Tests\Integration\IntegrationTestCase;
use Doctrine\DBAL\Connection;
use Symfony\Bundle\FrameworkBundle\Console\Application;
use Symfony\Component\Console\Tester\CommandTester;

final class DevSeedCommandTest extends IntegrationTestCase
{
    public function testItSeedsTheExampleAccountsAndCanRunAgain(): void
    {
        $tester = $this->tester();

        $tester->execute([]);
        $tester->assertCommandIsSuccessful();
        $firstLeo = $this->childNamed('Léo');
        $tester->execute([]);
        $tester->assertCommandIsSuccessful();
        $this->entityManager()->clear();

        self::assertNull($this->service(ChildRepository::class)->find($firstLeo->id()), 'le premier Léo est supprimé');
        $leo = $this->childNamed('Léo');
        $maelle = $this->childNamed('Maëlle');
        self::assertCount(3, $this->service(ChildRepository::class)->findByGuardian($this->account(DevSeedCommand::PARENT)->id()));
        self::assertSame('emoji2', $this->childNamed('Lou')->pinKind()->value);
        self::assertCount(2, $leo->guardians());
        self::assertCount(1, $maelle->guardians());
        self::assertTrue($leo->hasPin());
        self::assertTrue($maelle->hasPin());

        $classrooms = $this->service(ClassroomRepository::class)->findByTeacher($this->account(DevSeedCommand::TEACHER)->id());
        self::assertEqualsCanonicalizing(['CM2 B', '4e A — anglais'], array_map(static fn (Classroom $classroom): string => $classroom->name()->value, $classrooms));
        $memberships = array_column(array_map(
            static fn (ClassroomChild $member): array => [$member->classroom()->name()->value, $member->displayName()->value],
            $this->service(ClassroomRepository::class)->findMemberships($leo->id(), $maelle->id()),
        ), 1, 0);
        ksort($memberships);
        self::assertSame(['4e A — anglais' => 'Maëlle D.', 'CM2 B' => 'Léo B.'], $memberships);
        // d'autres familles remplissent les classes ; rattachés avant leurs événements, sauf Adam (il y a 10 jours)
        self::assertEqualsCanonicalizing(
            [['CM2 B', 7], ['4e A — anglais', 4]],
            array_map(static fn (Classroom $classroom): array => [$classroom->name()->value, $classroom->childCount()], $classrooms),
        );
        $joined = [];
        foreach ($classrooms as $classroom) {
            foreach ($classroom->children() as $member) {
                $joined[$member->displayName()->value] = (int) round((new \DateTimeImmutable()->getTimestamp() - $member->joinedAt()->getTimestamp()) / 86400);
            }
        }
        self::assertSame([35, 10], [$joined['Léo B.'], $joined['Adam T.']]);

        // un poste de classe qui porte les deux classes (celui du premier lancement est parti), Jade y est bloquée
        $cm2 = array_find($classrooms, static fn (Classroom $classroom): bool => 'CM2 B' === $classroom->name()->value);
        self::assertInstanceOf(Classroom::class, $cm2);
        $posts = $this->service(DeviceRepository::class)->findClassroomLinks($cm2->id());
        self::assertSame(['Salle info, poste 1'], array_map(static fn (DeviceClassroom $link): string => $link->device()->label()->value, $posts));
        self::assertCount(2, $posts[0]->device()->classroomLinks());
        $blocked = array_map(static fn (ClassroomChild $member): string => $member->displayName()->value, array_filter($cm2->children(), static fn (ClassroomChild $member): bool => $member->isBlocked()));
        self::assertSame(['Jade L.'], array_values($blocked));

        // un seul appareil par enfant : ceux du premier lancement sont partis avec les comptes
        self::assertCount(1, $this->service(DeviceRepository::class)->findByChild($leo->id()));
        self::assertCount(1, $this->service(DeviceRepository::class)->findByChild($maelle->id()));
        $connection = $this->service(Connection::class);
        self::assertSame(1, (int) $connection->fetchOne('SELECT version FROM child_save WHERE child_id = ?', [$leo->id()->value]));
        self::assertGreaterThan(20, (int) $connection->fetchOne("SELECT count(*) FROM child_event WHERE child_id = ? AND type = 'session'", [$maelle->id()->value]));
        self::assertGreaterThan(20, (int) $connection->fetchOne("SELECT count(*) FROM child_event WHERE child_id = ? AND type = 'mistake'", [$leo->id()->value]));
        self::assertGreaterThan(0, (int) $connection->fetchOne('SELECT count(*) FROM world_progress WHERE child_id = ?', [$maelle->id()->value]));

        $output = $tester->getDisplay();
        foreach ([DevSeedCommand::TEACHER, DevSeedCommand::PARENT, DevSeedCommand::SECOND_PARENT] as $email) {
            self::assertStringContainsString('/api/auth/check?user='.$email, $output);
        }
        self::assertStringContainsString('4826', $output);
        self::assertStringContainsString('nadia@example.org', $output);
        self::assertStringContainsString('Code de poste', $output);
        // une carte par enfant de maman@, avec le lien de son QR code
        foreach ([$leo, $maelle, $this->childNamed('Lou')] as $child) {
            self::assertNotNull($this->service(LoginCardRepository::class)->findByChild($child->id()));
        }
        self::assertSame(3, substr_count($output, '/#carte='));
    }

    public function testLinksOnlyCreatesNothing(): void
    {
        $tester = $this->tester();
        $tester->execute([]);
        $leo = $this->childNamed('Léo');

        $tester->execute(['--links' => true]);

        $tester->assertCommandIsSuccessful();
        $this->entityManager()->clear();
        self::assertSame($leo->id()->value, $this->childNamed('Léo')->id()->value);
        self::assertStringContainsString('/api/auth/check?user='.DevSeedCommand::SECOND_PARENT, $tester->getDisplay());
        self::assertStringNotContainsString('Code pour les parents', $tester->getDisplay());
        self::assertSame(3, substr_count($tester->getDisplay(), '/#carte='));
    }

    private function tester(): CommandTester
    {
        return new CommandTester(new Application(self::$kernel ?? self::bootKernel())->find('app:dev:seed'));
    }

    private function account(string $email): Adult
    {
        $adult = $this->service(AdultRepository::class)->findByEmail(Email::fromString($email));
        self::assertInstanceOf(Adult::class, $adult);

        return $adult;
    }

    private function childNamed(string $pseudo): Child
    {
        $children = $this->service(ChildRepository::class)->findByGuardian($this->account(DevSeedCommand::PARENT)->id());
        $child = array_find($children, static fn (Child $child): bool => $pseudo === $child->pseudo()->value);
        self::assertInstanceOf(Child::class, $child);

        return $child;
    }
}
