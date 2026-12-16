<?php

declare(strict_types=1);

namespace App\Tests\Integration\Grade;

use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\UpdateChild\UpdateChildInput;
use App\Application\Command\Grade\AddGrade\AddGradeInput;
use App\Application\Command\Grade\DeleteGrade\DeleteGradeInput;
use App\Application\Command\Grade\DeleteReportAverage\DeleteReportAverageInput;
use App\Application\Command\Grade\SetGradeYear\SetGradeYearInput;
use App\Application\Command\Grade\SetReportAverage\SetReportAverageInput;
use App\Application\Command\Grade\UpdateGrade\UpdateGradeInput;
use App\Application\Query\Grade\GetGradeBook\GetGradeBookInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Grade\Day;
use App\Domain\Grade\Exception\GradeNotFoundException;
use App\Domain\Grade\Exception\GradesUnavailableException;
use App\Domain\Grade\Exception\InvalidGradeException;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeRepository;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\GradingYearRepository;
use App\Domain\Grade\Mark;
use App\Domain\Grade\PeriodKind;
use App\Domain\Grade\ReportAverageRepository;
use App\Domain\Grade\SchoolYear;
use App\Tests\Integration\IntegrationTestCase;

final class GradesTest extends IntegrationTestCase
{
    public function testAGradeIsAddedCorrectedAndDeleted(): void
    {
        self::mockTime('2026-12-16 10:00:00');
        [$parent, $child] = $this->parentAndChild();

        $id = $this->commandBus()->dispatch(new AddGradeInput($parent, $child, GradeSubject::Maths, Day::fromString('2026-10-01'), Mark::of(7.5, 10, 2, 6), GradeLabel::fromString('Fractions')))->gradeId;
        $this->entityManager()->clear();
        $grade = $this->grades()->getForChild($id, $child);
        self::assertSame([GradeSubject::Maths, '2026-10-01', 15.0, 2.0, 12.0, 'Fractions'], [$grade->subject(), $grade->day()->value, $grade->mark()->onTwenty(), $grade->mark()->coefficient, $grade->mark()->classAverageOnTwenty(), $grade->label()?->value]);

        $this->commandBus()->dispatch(new UpdateGradeInput($parent, $child, $id, value: 9, changeClassAverage: true, changeLabel: true));
        $this->entityManager()->clear();
        $grade = $this->grades()->getForChild($id, $child);
        self::assertSame([18.0, null, null], [$grade->mark()->onTwenty(), $grade->mark()->classAverageOnTwenty(), $grade->label()]);

        $this->commandBus()->dispatch(new DeleteGradeInput($parent, $child, $id));
        $this->entityManager()->clear();
        $this->expectException(GradeNotFoundException::class);
        $this->grades()->getForChild($id, $child);
    }

    public function testAReportAverageIsSetChangedAndRemoved(): void
    {
        self::mockTime('2026-12-16 10:00:00');
        [$parent, $child] = $this->parentAndChild();
        $year = SchoolYear::of(2026);

        $this->commandBus()->dispatch(new SetReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths, Mark::of(12, Mark::TWENTY, 1.0, 11)));
        $this->commandBus()->dispatch(new SetReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths, Mark::of(13.5)));
        $this->entityManager()->clear();
        $report = $this->reports()->find($child, $year, 1, GradeSubject::Maths);
        self::assertNotNull($report);
        self::assertSame([13.5, null], [$report->value(), $report->classAverage()]);
        self::assertCount(1, $this->reports()->findByChildAndYear($child, $year));

        $this->commandBus()->dispatch(new DeleteReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths));
        $this->entityManager()->clear();
        self::assertNull($this->reports()->find($child, $year, 1, GradeSubject::Maths));
    }

    public function testChangingTheKindOfPeriodsClearsTheReportAveragesOfThatYearOnly(): void
    {
        self::mockTime('2026-12-16 10:00:00');
        [$parent, $child] = $this->parentAndChild();
        $year = SchoolYear::of(2026);
        $previous = SchoolYear::of(2025);
        $this->report($parent, $child, $year);
        $this->report($parent, $child, $previous);

        // première fois, mêmes trimestres avec d'autres dates : les moyennes restent
        $ends = [Day::fromString('2026-12-04'), Day::fromString('2027-03-19'), Day::fromString('2027-07-04')];
        $this->commandBus()->dispatch(new SetGradeYearInput($parent, $child, $year, PeriodKind::Trimester, $ends));
        $this->entityManager()->clear();
        self::assertCount(1, $this->reports()->findByChildAndYear($child, $year));
        self::assertSame(['2026-12-04', '2027-03-19', '2027-07-04'], array_map(static fn (Day $day): string => $day->value, $this->gradingYears()->find($child, $year)?->periods()->ends ?? []));

        // même découpage, d'autres dates : les moyennes restent, les dates changent
        $this->commandBus()->dispatch(new SetGradeYearInput($parent, $child, $year, PeriodKind::Trimester));
        $this->entityManager()->clear();
        self::assertCount(1, $this->reports()->findByChildAndYear($child, $year));
        self::assertSame(['2026-11-30', '2027-03-15', '2027-06-30'], array_map(static fn (Day $day): string => $day->value, $this->gradingYears()->find($child, $year)?->periods()->ends ?? []));

        // semestres : les moyennes de l'année partent, pas celles de l'année d'avant
        $this->commandBus()->dispatch(new SetGradeYearInput($parent, $child, $year, PeriodKind::Semester));
        $this->entityManager()->clear();
        self::assertSame([], $this->reports()->findByChildAndYear($child, $year));
        self::assertCount(1, $this->reports()->findByChildAndYear($child, $previous));
        self::assertSame(PeriodKind::Semester, $this->gradingYears()->find($child, $year)?->periods()->kind);
    }

    public function testAFirstSetupWithAnotherKindClearsTheReportAverages(): void
    {
        self::mockTime('2026-12-16 10:00:00');
        [$parent, $child] = $this->parentAndChild();
        $year = SchoolYear::of(2026);
        $this->report($parent, $child, $year);

        $this->commandBus()->dispatch(new SetGradeYearInput($parent, $child, $year, PeriodKind::None));
        $this->entityManager()->clear();

        self::assertSame([], $this->reports()->findByChildAndYear($child, $year));
    }

    public function testAChildMovedBelow6eKeepsGradesThatTheParentsReadAndDelete(): void
    {
        self::mockTime('2026-12-16 10:00:00');
        [$parent, $child] = $this->parentAndChild();
        $year = SchoolYear::of(2026);
        $id = $this->commandBus()->dispatch(new AddGradeInput($parent, $child, GradeSubject::Maths, Day::fromString('2026-10-01'), Mark::of(12)))->gradeId;
        $this->report($parent, $child, $year);
        $this->commandBus()->dispatch(new UpdateChildInput($parent, $child, level: Level::fromString('cm2')));
        $this->entityManager()->clear();

        $book = $this->queryBus()->ask(new GetGradeBookInput($parent, $child, $year));
        self::assertSame([1, 1], [\count($book->grades), \count($book->reportAverages)]);
        foreach ([
            new UpdateGradeInput($parent, $child, $id, value: 13),
            new AddGradeInput($parent, $child, GradeSubject::Maths, Day::fromString('2026-10-02'), Mark::of(12)),
            new SetReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths, Mark::of(13)),
            new SetGradeYearInput($parent, $child, $year, PeriodKind::Semester),
        ] as $input) {
            try {
                $this->commandBus()->dispatch($input);
                self::fail($input::class.' passe avant la 6e');
            } catch (GradesUnavailableException) {
            }
        }

        $this->commandBus()->dispatch(new DeleteGradeInput($parent, $child, $id));
        $this->commandBus()->dispatch(new DeleteReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths));
        $this->entityManager()->clear();
        self::assertSame([0, []], [$this->grades()->countByChildAndYear($child, $year), $this->reports()->findByChildAndYear($child, $year)]);
    }

    public function testTheYearsBeforeThePreviousOneNoLongerChange(): void
    {
        self::mockTime('2025-06-10 10:00:00');
        [$parent, $child] = $this->parentAndChild();
        $old = SchoolYear::of(2024);
        $id = $this->commandBus()->dispatch(new AddGradeInput($parent, $child, GradeSubject::Maths, Day::fromString('2025-06-02'), Mark::of(12)))->gradeId;
        $this->report($parent, $child, $old);

        self::mockTime('2026-12-16 10:00:00');
        foreach ([
            'date' => new UpdateGradeInput($parent, $child, $id, value: 13),
            'year' => new DeleteReportAverageInput($parent, $child, $old, 1, GradeSubject::Maths),
        ] as $field => $input) {
            try {
                $this->commandBus()->dispatch($input);
                self::fail($input::class.' passe sur une année figée');
            } catch (InvalidGradeException $e) {
                self::assertSame($field, $e->field);
            }
        }
        $this->entityManager()->clear();
        self::assertSame(12.0, $this->grades()->getForChild($id, $child)->mark()->onTwenty());
        self::assertCount(1, $this->reports()->findByChildAndYear($child, $old));

        // la suppression d'une note reste permise, pour effacer des données
        $this->commandBus()->dispatch(new DeleteGradeInput($parent, $child, $id));
        $this->entityManager()->clear();
        self::assertSame(0, $this->grades()->countByChildAndYear($child, $old));
    }

    /**
     * @return array{AdultId, ChildId}
     */
    private function parentAndChild(): array
    {
        $parent = $this->adult('parent@example.org');
        $child = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Maëlle'), Level::fromString('4e'), Avatar::fromString('🦊')))->childId;

        return [$parent, $child];
    }

    private function report(AdultId $parent, ChildId $child, SchoolYear $year): void
    {
        $this->commandBus()->dispatch(new SetReportAverageInput($parent, $child, $year, 1, GradeSubject::Maths, Mark::of(12)));
    }

    private function grades(): GradeRepository
    {
        return $this->service(GradeRepository::class);
    }

    private function reports(): ReportAverageRepository
    {
        return $this->service(ReportAverageRepository::class);
    }

    private function gradingYears(): GradingYearRepository
    {
        return $this->service(GradingYearRepository::class);
    }
}
