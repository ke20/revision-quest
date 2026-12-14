<?php

declare(strict_types=1);

namespace App\Tests\Integration\Classroom;

use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Command\Classroom\JoinClassroom\JoinClassroomInput;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Command\Progress\RecordEvents\EventInput;
use App\Application\Command\Progress\RecordEvents\RecordEventsInput;
use App\Application\Command\Sync\PutSave\PutSaveInput;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Application\Query\Classroom\GetClassroomChildChapterStats\GetClassroomChildChapterStatsInput;
use App\Application\Query\Classroom\GetClassroomChildMistakes\GetClassroomChildMistakesInput;
use App\Application\Query\Classroom\GetClassroomChildProgress\GetClassroomChildProgressInput;
use App\Application\Query\Classroom\GetClassroomProgress\ClassroomChapterStatOutput;
use App\Application\Query\Classroom\GetClassroomProgress\ClassroomChildSummaryOutput;
use App\Application\Query\Classroom\GetClassroomProgress\GetClassroomProgressInput;
use App\Application\Query\Classroom\GetClassroomProgress\MissedExerciseOutput;
use App\Application\Query\Progress\ChapterStatOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\PreviousPeriodOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Domain\Account\AdultId;
use App\Domain\Account\Role;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Progress\EventId;
use App\Domain\Sync\SaveData;
use App\Tests\Integration\IntegrationTestCase;
use App\Tests\SaveExample;

/**
 * Le suivi d'une classe par son enseignant : matières de la classe seulement, jamais avant le rattachement de
 * l'élève, par le vrai bus, avec Doctrine et PostgreSQL.
 */
final class ClassroomProgressTest extends IntegrationTestCase
{
    private const string FRACTIONS = '5e/maths/fractions';
    private const string ENGLISH = '5e/anglais/present-simple';
    private const string EXERCISE_A = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';
    private const string EXERCISE_B = 'ae931ff5-fbc7-4387-8239-94f8b18750c9';
    private const string EXERCISE_C = '5d0b6c0e-8f6a-4f53-9d5b-0f6a1b2c3d4e';

    private AdultId $teacher;
    private AdultId $parent;
    private ClassroomId $classroom;

    public function testTheTeacherSeesOnlyTheSubjectsOfTheClassroomSinceEachChildJoined(): void
    {
        [$leo, $zoe] = $this->classroomWithTwoChildren();

        $progress = $this->queryBus()->ask(new GetClassroomProgressInput($this->teacher, $this->classroom));

        self::assertNull($progress->days);
        // par nom ; Zoé n'a pas joué en maths depuis son rattachement
        self::assertEquals(
            [['Léo B.', '2026-12-09'], ['Zoé M.', null]],
            array_map(static fn (ClassroomChildSummaryOutput $child): array => [$child->member->displayName, $child->lastPlayedOn], $progress->children),
        );
        // ni le chapitre d'anglais, ni les erreurs d'avant le rattachement
        self::assertEquals([
            new ClassroomChapterStatOutput($leo->value, self::FRACTIONS, 4, 1, 10, 7, 600),
            new ClassroomChapterStatOutput($zoe->value, self::FRACTIONS, 2, 0, 0, 0, 0),
        ], $this->sortedByChild($progress->chapters, $leo));
        // A raté par les deux élèves passe avant B, raté 3 fois par Léo seul
        self::assertEquals([
            new MissedExerciseOutput(self::FRACTIONS, self::EXERCISE_A, 2, 2),
            new MissedExerciseOutput(self::FRACTIONS, self::EXERCISE_B, 1, 3),
            new MissedExerciseOutput(self::FRACTIONS, self::EXERCISE_C, 1, 1),
        ], $progress->missedExercises);

        // sur 7 jours (4 au 10 décembre à Paris) : la première erreur de Léo sur B (le 3) n'y est plus
        $week = $this->queryBus()->ask(new GetClassroomProgressInput($this->teacher, $this->classroom, 7));
        self::assertSame(7, $week->days);
        self::assertEquals([
            new ClassroomChapterStatOutput($leo->value, self::FRACTIONS, 3, 1, 10, 7, 600),
            new ClassroomChapterStatOutput($zoe->value, self::FRACTIONS, 2, 0, 0, 0, 0),
        ], $this->sortedByChild($week->chapters, $leo));
    }

    public function testThePeriodOfAChildNeverStartsBeforeItJoined(): void
    {
        [$leo] = $this->classroomWithTwoChildren();

        // 30 jours remonteraient au 11 novembre : les événements d'avant le rattachement (2 décembre) restent exclus
        $month = $this->queryBus()->ask(new GetClassroomChildChapterStatsInput($this->teacher, $this->classroom, $leo, 30));
        self::assertEquals([new ChapterStatOutput(self::FRACTIONS, 4, 1, 10, 7, 600, null)], $month->chapters);

        // les 7 jours d'avant la période (27 novembre au 3 décembre) commencent avant le rattachement : pas de tendance
        $week = $this->queryBus()->ask(new GetClassroomChildChapterStatsInput($this->teacher, $this->classroom, $leo, 7));
        self::assertEquals([new ChapterStatOutput(self::FRACTIONS, 3, 1, 10, 7, 600, null)], $week->chapters);

        $mistakes = $this->queryBus()->ask(new GetClassroomChildMistakesInput($this->teacher, $this->classroom, $leo, self::FRACTIONS));
        self::assertSame(['2026-12-09 10:00:00', '2026-12-08 10:00:00', '2026-12-07 10:00:00', '2026-12-03 10:00:00'], $this->dates($mistakes->mistakes));
        $page = $this->queryBus()->ask(new GetClassroomChildMistakesInput($this->teacher, $this->classroom, $leo, self::FRACTIONS, 7, new \DateTimeImmutable('2026-12-08 10:00:00')));
        self::assertSame(['2026-12-07 10:00:00'], $this->dates($page->mistakes));
        // un chapitre hors des matières de la classe ne rend rien
        $english = $this->queryBus()->ask(new GetClassroomChildMistakesInput($this->teacher, $this->classroom, $leo, self::ENGLISH));
        self::assertSame([], $english->mistakes);
    }

    public function testTheDaysBeforeThePeriodAreComparedOnlyWhenTheChildHadAlreadyJoined(): void
    {
        self::mockTime('2026-11-01 10:00:00');
        $this->teacherWithClassroom([Subject::Maths]);
        $leo = $this->createChild('Léo');
        $tablet = $this->pair($leo);
        $this->join($leo, 'Léo B.');
        self::mockTime('2026-12-10 12:00:00');
        $this->record($tablet, $leo, [
            $this->mistake('2026-12-09 10:00:00', self::EXERCISE_A),
            $this->mistake('2026-12-01 10:00:00', self::EXERCISE_A),
            $this->session('2026-11-28 10:00:00', 300, 10, 5),
        ]);

        $week = $this->queryBus()->ask(new GetClassroomChildChapterStatsInput($this->teacher, $this->classroom, $leo, 7));

        self::assertEquals([new ChapterStatOutput(self::FRACTIONS, 1, 0, 0, 0, 0, new PreviousPeriodOutput(1, 10, 5))], $week->chapters);
    }

    public function testThePupilPageShowsStarsObtainedBeforeJoiningButPlayTimeOnlySince(): void
    {
        [$leo] = $this->classroomWithTwoChildren();

        $progress = $this->queryBus()->ask(new GetClassroomChildProgressInput($this->teacher, $this->classroom, $leo));

        self::assertSame($this->classroom->value, $progress->classroomId);
        self::assertSame(['Léo B.', 'cm2'], [$progress->member->displayName, $progress->member->level]);
        self::assertSame(['maths'], $progress->subjects);
        // le monde de maths réussi avant le rattachement, pas celui d'anglais
        self::assertSame([[self::FRACTIONS, 'monde-1', 2]], array_map(static fn (WorldRecordOutput $world): array => [$world->pack, $world->world, $world->stars], $progress->worlds));
        // la session du 1er décembre (avant le rattachement) et celle d'anglais ne comptent pas
        self::assertSame(['2026-12-09' => 600], $progress->playTime);
    }

    public function testOnlyTheTeacherSeesItsPupils(): void
    {
        [$leo] = $this->classroomWithTwoChildren();
        $outsider = $this->createChild('Noé');

        foreach ([
            new GetClassroomProgressInput($this->adult('autre@example.org', Role::Teacher), $this->classroom),
            new GetClassroomProgressInput($this->parent, $this->classroom),
            new GetClassroomChildProgressInput($this->teacher, $this->classroom, $outsider),
            new GetClassroomChildChapterStatsInput($this->teacher, $this->classroom, $outsider),
            new GetClassroomChildMistakesInput($this->teacher, $this->classroom, $outsider, self::FRACTIONS),
            new GetClassroomChildProgressInput($this->teacher, ClassroomId::generate(), $leo),
        ] as $input) {
            try {
                $this->queryBus()->ask($input);
                self::fail($input::class.' should not find it.');
            } catch (ClassroomNotFoundException) {
                $this->addToAssertionCount(1);
            }
        }
    }

    /**
     * Une classe de maths ; Léo la rejoint le 2 décembre, Zoé le 5. Chacun a joué avant et après, en maths et en
     * anglais. Lecture le 10 décembre à midi.
     *
     * @return array{ChildId, ChildId}
     */
    private function classroomWithTwoChildren(): array
    {
        self::mockTime('2026-11-25 10:00:00');
        $this->teacherWithClassroom([Subject::Maths]);
        $leo = $this->createChild('Léo');
        $zoe = $this->createChild('Zoé');
        $tablet = $this->pair($leo);
        $phone = $this->pair($zoe, DeviceKey::generate());
        // avant le rattachement : une sauvegarde avec un monde de maths et un d'anglais, une session, une erreur
        $save = str_replace('"'.self::FRACTIONS.'":{"worlds":{}', '"'.self::FRACTIONS.'":{"worlds":{"monde-1":{"stars":2,"accuracy":0.7,"completed":true}}', SaveExample::json(), $replaced);
        self::assertSame(1, $replaced);
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 0, SaveData::fromJson($save)));

        self::mockTime('2026-12-01 10:00:00');
        $this->record($tablet, $leo, [
            $this->mistake('2026-11-30 10:00:00', self::EXERCISE_A),
            $this->session('2026-12-01 09:00:00', 900, 20, 2),
        ]);
        self::mockTime('2026-12-02 10:00:00');
        $this->join($leo, 'Léo B.');
        self::mockTime('2026-12-05 10:00:00');
        $this->join($zoe, 'Zoé M.');
        $this->record($phone, $zoe, [
            $this->mistake('2026-12-04 10:00:00', self::EXERCISE_B),
            $this->session('2026-12-04 09:00:00', 300, 8, 8),
        ]);

        self::mockTime('2026-12-10 12:00:00');
        $this->record($tablet, $leo, [
            $this->mistake('2026-12-03 10:00:00', self::EXERCISE_B),
            $this->mistake('2026-12-07 10:00:00', self::EXERCISE_B),
            $this->mistake('2026-12-08 10:00:00', self::EXERCISE_B),
            $this->mistake('2026-12-09 10:00:00', self::EXERCISE_A),
            $this->session('2026-12-09 09:00:00', 600, 10, 7),
            // une autre matière : jamais vue par l'enseignant
            EventInput::mistake(EventId::generate(), new \DateTimeImmutable('2026-12-09 11:00:00'), self::ENGLISH, self::EXERCISE_A, 'is'),
            EventInput::session(EventId::generate(), new \DateTimeImmutable('2026-12-10 09:00:00'), self::ENGLISH, 'monde-1', 120, 4, 4),
        ]);
        $this->record($phone, $zoe, [
            $this->mistake('2026-12-08 10:00:00', self::EXERCISE_A),
            $this->mistake('2026-12-08 11:00:00', self::EXERCISE_C),
        ]);

        return [$leo, $zoe];
    }

    /**
     * @param list<Subject>|null $subjects
     */
    private function teacherWithClassroom(?array $subjects): void
    {
        $this->teacher = $this->adult('prof@example.org', Role::Teacher);
        $this->parent = $this->adult('parent@example.org');
        $this->classroom = $this->commandBus()->dispatch(new CreateClassroomInput($this->teacher, ClassroomName::fromString('5e B'), $subjects))->classroomId;
    }

    private function join(ChildId $childId, string $displayName): void
    {
        $code = $this->queryBus()->ask(new GetClassroomInput($this->teacher, $this->classroom))->classroom->joinCode;
        $this->commandBus()->dispatch(new JoinClassroomInput($this->parent, $childId, JoinCode::fromString($code), DisplayName::fromString($displayName)));
    }

    private function createChild(string $pseudo): ChildId
    {
        $childId = $this->commandBus()->dispatch(new CreateChildInput($this->parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
        $this->commandBus()->dispatch(new SetChildPinInput($this->parent, $childId, '2580'));

        return $childId;
    }

    private function pair(ChildId $childId, ?DeviceKey $deviceKey = null): PairedDeviceOutput
    {
        $code = $this->commandBus()->dispatch(new CreatePairingCodeInput($this->parent, $childId))->code;

        return $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code, $deviceKey))->paired ?? self::fail('The device is not paired.');
    }

    /**
     * @param list<EventInput> $events
     */
    private function record(PairedDeviceOutput $device, ChildId $childId, array $events): void
    {
        $this->commandBus()->dispatch(new RecordEventsInput($device->deviceKey, $childId, $events));
    }

    private function mistake(string $at, string $exercise): EventInput
    {
        return EventInput::mistake(EventId::generate(), new \DateTimeImmutable($at), self::FRACTIONS, $exercise, '3/4');
    }

    private function session(string $at, int $seconds, int $answered, int $correct): EventInput
    {
        return EventInput::session(EventId::generate(), new \DateTimeImmutable($at), self::FRACTIONS, 'monde-1', $seconds, $answered, $correct);
    }

    /**
     * @param list<ClassroomChapterStatOutput> $chapters
     *
     * @return list<ClassroomChapterStatOutput> Léo d'abord
     */
    private function sortedByChild(array $chapters, ChildId $first): array
    {
        usort($chapters, static fn (ClassroomChapterStatOutput $a, ClassroomChapterStatOutput $b): int => ($a->childId === $first->value ? 0 : 1) <=> ($b->childId === $first->value ? 0 : 1));

        return $chapters;
    }

    /**
     * @param list<EventOutput> $events
     *
     * @return list<string>
     */
    private function dates(array $events): array
    {
        return array_map(static fn (EventOutput $event): string => $event->occurredAt->format('Y-m-d H:i:s'), $events);
    }
}
