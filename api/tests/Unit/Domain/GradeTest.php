<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Grade\AverageSource;
use App\Domain\Grade\Day;
use App\Domain\Grade\Exception\GradesUnavailableException;
use App\Domain\Grade\Exception\InvalidGradeException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeBook;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Domain\Grade\MonthAverage;
use App\Domain\Grade\PeriodAverage;
use App\Domain\Grade\PeriodKind;
use App\Domain\Grade\Periods;
use App\Domain\Grade\ReportAverage;
use App\Domain\Grade\SchoolYear;
use App\Domain\Grade\SubjectSummary;
use App\Domain\Grade\Trend;
use App\Domain\Shared\Email;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * Les notes d'un enfant : règles de saisie, périodes et calculs (moyennes, tendance).
 */
final class GradeTest extends TestCase
{
    use ClockSensitiveTrait;

    protected function setUp(): void
    {
        self::mockTime('2027-03-20 10:00:00');
    }

    public function testASchoolYearRunsFromSeptemberToAugust(): void
    {
        self::assertSame(2026, SchoolYear::containing(Day::fromString('2026-09-01'))->value);
        self::assertSame(2025, SchoolYear::containing(Day::fromString('2026-08-31'))->value);
        self::assertSame(2026, SchoolYear::current()->value);
        self::assertSame(['2026-09-01', '2027-08-31'], [SchoolYear::of(2026)->first()->value, SchoolYear::of(2026)->last()->value]);

        $this->expectException(\InvalidArgumentException::class);
        SchoolYear::of(1999);
    }

    public function testADayIsAnExistingDate(): void
    {
        self::assertSame('2027-02-28', Day::fromString('2027-02-28')->value);
        foreach (['2027-02-30', '2027-2-3', '28/02/2027', ''] as $invalid) {
            try {
                Day::fromString($invalid);
                self::fail($invalid.' is accepted.');
            } catch (\InvalidArgumentException) {
            }
        }
    }

    public function testTheDefaultPeriodsAndTheirDays(): void
    {
        $year = SchoolYear::of(2026);
        $trimesters = Periods::byDefault($year);
        self::assertSame(['2026-11-30', '2027-03-15', '2027-06-30'], array_map(strval(...), $trimesters->ends));
        self::assertSame(
            [1, 1, 2, 3, 3],
            array_map(static fn (string $day): int => $trimesters->periodOf(Day::fromString($day)), ['2026-09-01', '2026-11-30', '2026-12-01', '2027-06-30', '2027-07-05']),
        );
        self::assertSame(['2027-01-31', '2027-06-30'], array_map(strval(...), Periods::of($year, PeriodKind::Semester)->ends));
        $none = Periods::of($year, PeriodKind::None, []);
        self::assertSame([1, 1], [$none->count(), $none->periodOf(Day::fromString('2027-05-01'))]);
    }

    /**
     * @param list<string> $ends
     */
    #[DataProvider('invalidEnds')]
    public function testInvalidPeriods(PeriodKind $kind, array $ends): void
    {
        $this->expectException(InvalidGradeException::class);
        Periods::of(SchoolYear::of(2026), $kind, array_map(Day::fromString(...), $ends));
    }

    /**
     * @return iterable<string, array{PeriodKind, list<string>}>
     */
    public static function invalidEnds(): iterable
    {
        yield 'trop peu de dates' => [PeriodKind::Trimester, ['2026-12-15', '2027-03-31']];
        yield 'dans le désordre' => [PeriodKind::Semester, ['2027-06-30', '2027-01-31']];
        yield 'deux fois la même' => [PeriodKind::Semester, ['2027-01-31', '2027-01-31']];
        yield 'hors de l\'année' => [PeriodKind::Semester, ['2027-01-31', '2027-09-10']];
        yield 'une date sans période' => [PeriodKind::None, ['2027-06-30']];
    }

    public function testAMarkFollowsItsScale(): void
    {
        $mark = Mark::of(7.5, 10, 2, 6.25);
        self::assertSame([15.0, 12.5], [$mark->onTwenty(), $mark->classAverageOnTwenty()]);

        $refused = [];
        foreach ([[21, 20, 1, null], [-1, 20, 1, null], [12.345, 20, 1, null], [12, 0, 1, null], [12, 120, 1, null], [12, 20, 0, null], [12, 20, 11, null], [12, 20, 1, 21]] as [$value, $outOf, $coefficient, $classAverage]) {
            try {
                Mark::of($value, $outOf, $coefficient, $classAverage);
            } catch (InvalidGradeException $exception) {
                $refused[] = $exception->field;
            }
        }
        self::assertSame(['value', 'value', 'value', 'outOf', 'outOf', 'coefficient', 'coefficient', 'classAverage'], $refused);
    }

    public function testALabelIsShortAndVisible(): void
    {
        self::assertSame('Contrôle de fractions', GradeLabel::fromString('  Contrôle de fractions ')->value);
        foreach (['', '   ', str_repeat('a', 61), "Contrôle\u{200B}"] as $invalid) {
            try {
                GradeLabel::fromString($invalid);
                self::fail($invalid.' is accepted.');
            } catch (\InvalidArgumentException) {
            }
        }
    }

    public function testGradesStartIn6e(): void
    {
        self::assertSame(GradeSubject::Maths, Grade::record($this->child('6e'), GradeSubject::Maths, Day::fromString('2027-03-01'), Mark::of(12))->subject());

        $this->expectException(GradesUnavailableException::class);
        Grade::record($this->child('cm2'), GradeSubject::Maths, Day::fromString('2027-03-01'), Mark::of(12));
    }

    public function testAGradeIsOfAPastDayOfThisSchoolYearOrThePreviousOne(): void
    {
        $child = $this->child();
        self::assertSame(2025, Grade::record($child, GradeSubject::Maths, Day::fromString('2025-09-01'), Mark::of(12))->schoolYear()->value);
        foreach (['2027-03-21', '2025-08-31'] as $day) {
            try {
                Grade::record($child, GradeSubject::Maths, Day::fromString($day), Mark::of(12));
                self::fail($day.' is accepted.');
            } catch (InvalidGradeException $exception) {
                self::assertSame('date', $exception->field);
            }
        }
    }

    public function testOnlyTheCurrentAndThePreviousSchoolYearsAreEditable(): void
    {
        Grade::assertEditableYear(SchoolYear::of(2026));
        Grade::assertEditableYear(SchoolYear::of(2025));

        $this->expectException(InvalidGradeException::class);
        Grade::assertEditableYear(SchoolYear::of(2027));
    }

    public function testACorrectedGradeMovesToItsNewSchoolYear(): void
    {
        $grade = Grade::record($this->child(), GradeSubject::Maths, Day::fromString('2027-03-01'), Mark::of(12), GradeLabel::fromString('Contrôle'));
        $grade->correct(GradeSubject::Svt, Day::fromString('2026-06-01'), Mark::of(8, 10), null);

        self::assertSame([GradeSubject::Svt, '2026-06-01', 2025, 16.0, null], [$grade->subject(), $grade->day()->value, $grade->schoolYear()->value, $grade->mark()->onTwenty(), $grade->label()]);
    }

    public function testThePeriodAveragesAreWeightedAndTheReportWins(): void
    {
        $child = $this->child();
        $year = SchoolYear::of(2026);
        $grades = [
            // 1er trimestre : (16 × 2 + 10 × 1) / 3 = 14 ; classe : 12, à comparer à 16 (seul devoir avec une moyenne
            // de classe)
            $this->grade($child, '2026-10-01', Mark::of(8, 10, 2, 6)),
            $this->grade($child, '2026-11-15', Mark::of(10)),
            // 2e trimestre : la moyenne du bulletin remplace celle des notes
            $this->grade($child, '2027-01-10', Mark::of(18)),
            $this->grade($child, '2026-12-05', Mark::of(9), GradeSubject::Francais),
        ];
        $reports = [ReportAverage::record($child, $year, 2, GradeSubject::Maths, Mark::of(15.5, 20, 1, 11.25))];

        $summaries = GradeBook::summarize(Periods::byDefault($year), $grades, $reports);

        self::assertSame([GradeSubject::Francais, GradeSubject::Maths], array_map(static fn (SubjectSummary $summary): GradeSubject => $summary->subject, $summaries));
        $maths = $summaries[1];
        self::assertEquals([
            new PeriodAverage(1, 14.0, 12.0, 16.0, AverageSource::Grades),
            new PeriodAverage(2, 15.5, 11.25, 15.5, AverageSource::Report),
            new PeriodAverage(3, null, null, null, null),
        ], $maths->periods);
        self::assertSame(14.75, $maths->yearAverage);
        self::assertNull($maths->trend);
        self::assertSame([null, 9.0, null], array_map(static fn (PeriodAverage $average): ?float => $average->average, $summaries[0]->periods));
    }

    public function testTheOverallAverageOfEachMonthIsTheMeanOfTheSubjectAverages(): void
    {
        $child = $this->child();
        $grades = [
            // septembre : maths (12 × 1 + 16 × 2) / 3 = 14,67 ; français 10 ; générale 12,33 ; classe : maths 10 seulement
            $this->grade($child, '2026-09-10', Mark::of(12, 20, 1, 10)),
            $this->grade($child, '2026-09-20', Mark::of(8, 10, 2)),
            $this->grade($child, '2026-09-15', Mark::of(10), GradeSubject::Francais),
            // novembre : maths 14, français 16 ; classe : 12 et 14
            $this->grade($child, '2026-11-05', Mark::of(14, 20, 1, 12)),
            $this->grade($child, '2026-11-20', Mark::of(16, 20, 1, 14), GradeSubject::Francais),
        ];

        $overall = GradeBook::overall(SchoolYear::of(2026), $grades, Day::today());

        // jusqu'au mois d'aujourd'hui (mars) ; depuis septembre : maths 58 / 4 = 14,5, français 13 ; classe : 11 et 14.
        // À comparer à la classe, les seuls devoirs avec une moyenne de classe : septembre maths 12 ; depuis
        // septembre maths 13 et français 16
        self::assertEquals([
            new MonthAverage('2026-09', 12.33, 10.0, 12.0, 12.33, 10.0, 12.0),
            new MonthAverage('2026-10', null, null, null, 12.33, 10.0, 12.0),
            new MonthAverage('2026-11', 15.0, 13.0, 15.0, 13.75, 12.5, 14.5),
            new MonthAverage('2026-12', null, null, null, 13.75, 12.5, 14.5),
            new MonthAverage('2027-01', null, null, null, 13.75, 12.5, 14.5),
            new MonthAverage('2027-02', null, null, null, 13.75, 12.5, 14.5),
            new MonthAverage('2027-03', null, null, null, 13.75, 12.5, 14.5),
        ], $overall);
        // une année passée s'arrête au mois de sa dernière note ; sans note, rien
        self::assertSame(['2025-09', '2025-10'], array_map(
            static fn (MonthAverage $month): string => $month->month,
            GradeBook::overall(SchoolYear::of(2025), [$this->grade($child, '2025-10-02', Mark::of(11))], Day::today()),
        ));
        self::assertSame([], GradeBook::overall(SchoolYear::of(2026), [], Day::today()));
    }

    public function testTheComparisonWithTheClassUsesTheSameGrades(): void
    {
        $child = $this->child();
        // maths 12 (classe 12), EPS 18 sans moyenne de classe, français 10,5 : générale 13,5 ; face à la classe : 12,5
        $grades = [
            $this->grade($child, '2026-10-01', Mark::of(12, 20, 1, 12)),
            $this->grade($child, '2026-10-02', Mark::of(18), GradeSubject::Eps),
            $this->grade($child, '2026-10-05', Mark::of(8), GradeSubject::Francais),
            $this->grade($child, '2026-10-06', Mark::of(13, 20, 1, 12), GradeSubject::Francais),
        ];

        $october = GradeBook::overall(SchoolYear::of(2026), $grades, Day::fromString('2026-10-31'))[1];
        $francais = GradeBook::summarize(Periods::byDefault(SchoolYear::of(2026)), $grades, [])[0];

        self::assertSame([13.5, 12.0, 12.5], [$october->runningAverage, $october->runningClassAverage, $october->runningComparableAverage]);
        // français : 10,5 en tout, mais 13 face à la classe (12)
        self::assertEquals(new PeriodAverage(1, 10.5, 12.0, 13.0, AverageSource::Grades), $francais->periods[0]);
    }

    /**
     * @param list<array{float, float}> $marks [note sur 20, coefficient], de la plus ancienne à la plus récente
     */
    #[DataProvider('trends')]
    public function testTheTrendComparesTheLastThreeGradesWithTheThreeBefore(array $marks, ?Trend $trend): void
    {
        $child = $this->child();
        $grades = [];
        foreach ($marks as $index => [$value, $coefficient]) {
            $grades[] = $this->grade($child, \sprintf('2026-10-%02d', $index + 1), Mark::of($value, 20, $coefficient));
        }

        self::assertSame($trend, GradeBook::trend(GradeBook::sorted(array_reverse($grades))));
    }

    /**
     * @return iterable<string, array{list<array{float, float}>, ?Trend}>
     */
    public static function trends(): iterable
    {
        yield 'trois notes : rien' => [[[10, 1], [12, 1], [14, 1]], null];
        yield 'quatre notes : une seule avant' => [[[10, 1], [11, 1], [11, 1], [11, 1]], Trend::Up];
        yield 'en hausse d\'un point tout juste' => [[[10, 1], [10, 1], [10, 1], [11, 1], [11, 1], [11, 1]], Trend::Up];
        yield 'stable sous un point' => [[[10, 1], [10, 1], [10, 1], [10.5, 1], [11, 1], [10, 1]], Trend::Stable];
        yield 'en baisse, coefficients compris' => [[[15, 1], [15, 1], [15, 1], [8, 3], [14, 1], [14, 1]], Trend::Down];
        yield 'les plus anciennes ne comptent plus' => [[[2, 1], [2, 1], [12, 1], [12, 1], [12, 1], [12, 1], [12, 1], [12, 1]], Trend::Stable];
    }

    private function grade(Child $child, string $day, Mark $mark, GradeSubject $subject = GradeSubject::Maths): Grade
    {
        return Grade::record($child, $subject, Day::fromString($day), $mark);
    }

    private function child(string $level = '4e'): Child
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));
        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Parent, false);

        return Child::create($adult, Pseudo::fromString('Maëlle'), Level::fromString($level), Avatar::fromString('🦊'));
    }
}
