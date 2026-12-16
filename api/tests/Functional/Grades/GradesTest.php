<?php

declare(strict_types=1);

namespace App\Tests\Functional\Grades;

use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Day;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Domain\Grade\SchoolYear;
use App\Tests\Functional\ApiTestCase;
use Doctrine\ORM\EntityManagerInterface;

final class GradesTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASessionOrADeviceKey(): void
    {
        $this->call('GET', '/api/children/'.self::UNKNOWN.'/grades');
        self::assertResponseStatusCodeSame(401);
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/grades', ['subject' => 'maths', 'date' => '2026-10-01', 'value' => 12]);
        self::assertResponseStatusCodeSame(401);
        $this->call('PATCH', '/api/children/'.self::UNKNOWN.'/grades/'.self::UNKNOWN, ['value' => 12]);
        self::assertResponseStatusCodeSame(401);
        $this->call('DELETE', '/api/children/'.self::UNKNOWN.'/grades/'.self::UNKNOWN);
        self::assertResponseStatusCodeSame(401);
        $this->call('PUT', '/api/children/'.self::UNKNOWN.'/grade-years/'.SchoolYear::current()->value, ['kind' => 'semester']);
        self::assertResponseStatusCodeSame(401);
        $this->call('PUT', '/api/children/'.self::UNKNOWN.'/report-averages/'.SchoolYear::current()->value.'/1/maths', ['value' => 12]);
        self::assertResponseStatusCodeSame(401);
        $this->call('DELETE', '/api/children/'.self::UNKNOWN.'/report-averages/'.SchoolYear::current()->value.'/1/maths');
        self::assertResponseStatusCodeSame(401);
        $this->call('GET', '/api/devices/me/children/'.self::UNKNOWN.'/grades');
        self::assertResponseStatusCodeSame(401);
    }

    public function testAParentEntersGradesAndReportAverages(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');
        $grades = '/api/children/'.$maelle.'/grades';
        $year = SchoolYear::current();
        $first = $year->first()->value;
        $today = Day::today()->value;

        $this->call('GET', $grades);
        self::assertResponseIsSuccessful();
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));
        self::assertSame([$year->value, [$year->value], 'trimester', false, [], [], []], [
            $this->json()['year'], $this->json()['years'], $this->json()['periods']['kind'], $this->json()['periods']['custom'], $this->json()['grades'], $this->json()['subjects'], $this->json()['overall'],
        ]);

        $this->call('POST', $grades, ['subject' => 'maths', 'date' => $first, 'value' => 15]);
        self::assertResponseStatusCodeSame(201);
        self::assertSame(['maths', $first, 15, 20, 1, null, null, 1], array_values(array_diff_key($this->json(), ['id' => true])));
        $this->call('POST', $grades, ['subject' => 'maths', 'date' => $today, 'value' => 7.5, 'outOf' => 10, 'coefficient' => 2, 'classAverage' => 6.25, 'label' => ' Contrôle des fractions ']);
        self::assertResponseStatusCodeSame(201);
        $second = $this->json()['id'];
        self::assertIsString($second);
        self::assertSame([7.5, 10, 2, 6.25, 'Contrôle des fractions'], [$this->json()['value'], $this->json()['outOf'], $this->json()['coefficient'], $this->json()['classAverage'], $this->json()['label']]);

        // champs refusés : un 400 qui nomme le champ
        foreach ([
            'value' => ['subject' => 'maths', 'date' => $today, 'value' => 25],
            'date' => ['subject' => 'maths', 'date' => '2100-01-01', 'value' => 12],
            'subject' => ['subject' => 'cuisine', 'date' => $today, 'value' => 12],
            'coefficient' => ['subject' => 'maths', 'date' => $today, 'value' => 12, 'coefficient' => 0],
            'label' => ['subject' => 'maths', 'date' => $today, 'value' => 12, 'label' => str_repeat('a', 61)],
        ] as $field => $body) {
            $this->call('POST', $grades, $body);
            self::assertResponseStatusCodeSame(400);
            self::assertSame($field, $this->json()['violations'][0]['field'], $field);
        }
        $this->call('POST', $grades, ['subject' => 'maths', 'date' => $today]);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', $grades, 'value=12', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        // correction : null efface l'intitulé, un champ absent ne change pas
        $this->call('PATCH', $grades.'/'.$second, ['value' => 8, 'label' => null]);
        self::assertResponseIsSuccessful();
        self::assertSame([8, 10, 6.25, null], [$this->json()['value'], $this->json()['outOf'], $this->json()['classAverage'], $this->json()['label']]);
        $this->call('PATCH', $grades.'/'.$second, ['outOf' => 5]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('value', $this->json()['violations'][0]['field']);
        foreach ([[], ['subject' => null], ['extra' => 1]] as $body) {
            $this->call('PATCH', $grades.'/'.$second, $body);
            self::assertResponseStatusCodeSame(400);
        }
        $this->call('PATCH', $grades.'/'.self::UNKNOWN, ['value' => 8]);
        self::assertResponseStatusCodeSame(404);
        $this->call('PATCH', $grades.'/'.$second, 'value=8', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/grades', ['subject' => 'maths', 'date' => $today, 'value' => 12]);
        self::assertResponseStatusCodeSame(404);

        $this->call('GET', $grades);
        self::assertSame(['maths'], array_column($this->json()['subjects'], 'subject'));
        self::assertCount(2, $this->json()['grades']);

        // moyenne du bulletin : elle remplace celle des notes de la période
        $report = '/api/children/'.$maelle.'/report-averages/'.$year->value.'/1/maths';
        $this->call('PUT', $report, ['value' => 13.5, 'classAverage' => 12]);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', $grades);
        self::assertSame([['subject' => 'maths', 'period' => 1, 'value' => 13.5, 'classAverage' => 12]], $this->json()['reportAverages']);
        self::assertSame(['period' => 1, 'average' => 13.5, 'classAverage' => 12, 'comparableAverage' => 13.5, 'source' => 'report'], $this->json()['subjects'][0]['periods'][0]);
        // la moyenne générale vient des notes seulement : (15 + 16 × 2) / 3, de septembre au mois en cours
        $overall = $this->json()['overall'];
        self::assertSame([substr($first, 0, 7), substr($today, 0, 7), 15.67, 12.5], [$overall[0]['month'], $overall[\count($overall) - 1]['month'], $overall[\count($overall) - 1]['runningAverage'], $overall[\count($overall) - 1]['runningClassAverage']]);
        foreach ([
            'period' => '/api/children/'.$maelle.'/report-averages/'.$year->value.'/4/maths',
            'subject' => '/api/children/'.$maelle.'/report-averages/'.$year->value.'/1/cuisine',
            'year' => '/api/children/'.$maelle.'/report-averages/'.($year->value + 1).'/1/maths',
        ] as $field => $path) {
            $this->call('PUT', $path, ['value' => 12]);
            self::assertResponseStatusCodeSame(400);
            self::assertSame($field, $this->json()['violations'][0]['field'], $field);
        }
        $this->call('PUT', $report, ['value' => 21]);
        self::assertResponseStatusCodeSame(400);
        $this->call('PUT', $report, 'value=12', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('DELETE', '/api/children/'.$maelle.'/report-averages/'.$year->value.'/4/maths');
        self::assertResponseStatusCodeSame(400);

        // périodes : un autre découpage efface les moyennes du bulletin de l'année
        $periods = '/api/children/'.$maelle.'/grade-years/'.$year->value;
        $this->call('PUT', $periods, ['kind' => 'semester', 'ends' => [$year->day($year->value + 1, 2, 15)->value, $year->day($year->value + 1, 7, 4)->value]]);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', $grades);
        self::assertSame(['semester', [($year->value + 1).'-02-15', ($year->value + 1).'-07-04'], true], array_values($this->json()['periods']));
        self::assertSame([], $this->json()['reportAverages']);
        self::assertCount(2, $this->json()['subjects'][0]['periods']);
        foreach ([['kind' => 'semester', 'ends' => [$first]], ['kind' => 'weekly'], ['kind' => 'none', 'ends' => ['2026-02-30']]] as $body) {
            $this->call('PUT', $periods, $body);
            self::assertResponseStatusCodeSame(400);
        }
        $this->call('PUT', $periods, 'kind=none', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        // l'export reprend les notes
        $this->call('GET', '/api/me/export');
        self::assertSame([$year->value], array_column($this->json()['children'][0]['gradeBooks'], 'year'));

        $this->call('DELETE', $report);
        self::assertResponseStatusCodeSame(204);
        $this->call('DELETE', $grades.'/'.$second);
        self::assertResponseStatusCodeSame(204);
        $this->call('DELETE', $grades.'/'.$second);
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', $grades.'?year=abc');
        self::assertResponseStatusCodeSame(400);
        $this->call('GET', $grades.'?year='.($year->value - 3));
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json()['grades']);
    }

    public function testGradesAreEnteredFrom6e(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $year = SchoolYear::current()->value;

        $this->call('GET', '/api/children/'.$leo.'/grades');
        self::assertResponseIsSuccessful();
        self::assertSame([[], []], [$this->json()['grades'], $this->json()['reportAverages']]);
        foreach ([
            ['POST', '/grades', ['subject' => 'maths', 'date' => Day::today()->value, 'value' => 12]],
            ['PATCH', '/grades/'.self::UNKNOWN, ['value' => 12]],
            ['PUT', '/grade-years/'.$year, ['kind' => 'semester']],
            ['PUT', '/report-averages/'.$year.'/1/maths', ['value' => 12]],
        ] as [$method, $path, $body]) {
            $this->call($method, '/api/children/'.$leo.$path, $body);
            self::assertResponseStatusCodeSame(409, $method.' '.$path);
            self::assertSame('/problems/grades-unavailable', $this->json()['type']);
        }

        $this->pair($leo);
        $this->call('GET', '/api/devices/me/children/'.$leo.'/grades');
        self::assertResponseStatusCodeSame(409);
    }

    public function testAChildMovedBelow6eKeepsGradesThatTheParentsReadAndDelete(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '6e');
        $grades = '/api/children/'.$maelle.'/grades';
        $report = '/api/children/'.$maelle.'/report-averages/'.SchoolYear::current()->value.'/1/maths';
        $this->call('POST', $grades, ['subject' => 'maths', 'date' => Day::today()->value, 'value' => 12]);
        $grade = $this->json()['id'];
        self::assertIsString($grade);
        $this->call('PUT', $report, ['value' => 13]);
        self::assertResponseStatusCodeSame(204);
        $this->call('PATCH', '/api/children/'.$maelle, ['level' => 'cm2']);
        self::assertResponseIsSuccessful();

        $this->call('GET', $grades);
        self::assertResponseIsSuccessful();
        self::assertSame([1, 1], [\count($this->json()['grades']), \count($this->json()['reportAverages'])]);
        $this->call('PATCH', $grades.'/'.$grade, ['value' => 14]);
        self::assertResponseStatusCodeSame(409);
        $this->call('DELETE', $grades.'/'.$grade);
        self::assertResponseStatusCodeSame(204);
        $this->call('DELETE', $report);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', $grades);
        self::assertSame([[], []], [$this->json()['grades'], $this->json()['reportAverages']]);
    }

    public function testAReportAverageOfAFrozenYearIsDeleted(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');

        $this->call('DELETE', '/api/children/'.$maelle.'/report-averages/'.(SchoolYear::current()->value - 2).'/1/maths');
        self::assertResponseStatusCodeSame(204);
    }

    public function testPeriodsAloneDoNotListAYear(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');
        $previous = SchoolYear::current()->value - 1;

        $this->call('PUT', '/api/children/'.$maelle.'/grade-years/'.$previous, ['kind' => 'semester']);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/children/'.$maelle.'/grades');
        self::assertSame([SchoolYear::current()->value], $this->json()['years']);
        // l'export garde les périodes réglées
        $this->call('GET', '/api/me/export');
        self::assertSame([$previous], array_column($this->json()['children'][0]['gradeBooks'], 'year'));
    }

    public function testAtMost400GradesPerSchoolYear(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');
        $entityManager = self::getContainer()->get(EntityManagerInterface::class);
        self::assertInstanceOf(EntityManagerInterface::class, $entityManager);
        $children = self::getContainer()->get(ChildRepository::class);
        self::assertInstanceOf(ChildRepository::class, $children);
        $child = $children->find(ChildId::fromString($maelle));
        self::assertNotNull($child);
        for ($i = 0; $i < Grade::MAX_PER_YEAR; ++$i) {
            $entityManager->persist(Grade::record($child, GradeSubject::Maths, Day::today(), Mark::of(12)));
        }
        $entityManager->flush();

        $this->call('POST', '/api/children/'.$maelle.'/grades', ['subject' => 'maths', 'date' => Day::today()->value, 'value' => 12]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-grades', $this->json()['type']);

        // une note de l'année précédente ne passe pas dans l'année pleine
        $this->call('POST', '/api/children/'.$maelle.'/grades', ['subject' => 'maths', 'date' => SchoolYear::current()->previous()->first()->value, 'value' => 12]);
        self::assertResponseStatusCodeSame(201);
        $this->call('PATCH', '/api/children/'.$maelle.'/grades/'.$this->json()['id'], ['date' => Day::today()->value]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-grades', $this->json()['type']);
    }

    public function testOnlyTheParentsSeeTheGrades(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');
        $this->call('POST', '/api/children/'.$maelle.'/grades', ['subject' => 'maths', 'date' => Day::today()->value, 'value' => 12]);
        $grade = $this->json()['id'];
        self::assertIsString($grade);

        foreach (['autre@example.org' => 'parent', 'prof@example.org' => 'teacher'] as $email => $role) {
            $this->client->getCookieJar()->clear();
            $this->signUp($email, $role);
            $this->call('GET', '/api/children/'.$maelle.'/grades');
            self::assertResponseStatusCodeSame(404);
            $this->call('PATCH', '/api/children/'.$maelle.'/grades/'.$grade, ['value' => 20]);
            self::assertResponseStatusCodeSame(404);
            $this->call('DELETE', '/api/children/'.$maelle.'/grades/'.$grade);
            self::assertResponseStatusCodeSame(404);
            $this->call('POST', '/api/children/'.$maelle.'/grades', ['subject' => 'maths', 'date' => Day::today()->value, 'value' => 12]);
            self::assertResponseStatusCodeSame(404);
            $this->call('PUT', '/api/children/'.$maelle.'/grade-years/'.SchoolYear::current()->value, ['kind' => 'semester']);
            self::assertResponseStatusCodeSame(404);
            $this->call('PUT', '/api/children/'.$maelle.'/report-averages/'.SchoolYear::current()->value.'/1/maths', ['value' => 12]);
            self::assertResponseStatusCodeSame(404);
            $this->call('DELETE', '/api/children/'.$maelle.'/report-averages/'.SchoolYear::current()->value.'/1/maths');
            self::assertResponseStatusCodeSame(404);
        }
    }

    public function testTheChildSeesItsGradesOnAFamilyDeviceOnly(): void
    {
        $this->signUp('parent@example.org');
        $maelle = $this->createChild('Maëlle', '4e');
        $this->call('POST', '/api/children/'.$maelle.'/grades', ['subject' => 'svt', 'date' => Day::today()->value, 'value' => 14, 'classAverage' => 11]);
        $deviceGrades = '/api/devices/me/children/'.$maelle.'/grades';

        $this->pair($maelle);
        $this->call('GET', $deviceGrades);
        self::assertResponseIsSuccessful();
        self::assertSame(['svt'], array_column($this->json()['subjects'], 'subject'));
        self::assertSame(11, $this->json()['grades'][0]['classAverage']);
        $this->call('GET', '/api/devices/me/children/'.self::UNKNOWN.'/grades');
        self::assertResponseStatusCodeSame(403);
        $this->call('GET', $deviceGrades.'?year=abc');
        self::assertResponseStatusCodeSame(400);

        // un poste partagé : jamais les notes
        $this->client->getCookieJar()->expire('rq_device', '/api');
        $this->pair($maelle, shared: true);
        $this->call('GET', $deviceGrades);
        self::assertResponseStatusCodeSame(403);
    }

    private function createChild(string $pseudo, string $level): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => $level, 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }

    /**
     * Relie l'appareil du client (son cookie rq_device) à cet enfant, par un code du parent connecté.
     */
    private function pair(string $childId, bool $shared = false): void
    {
        $this->call('POST', '/api/children/'.$childId.'/pairing-codes');
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code'], 'shared' => $shared]);
        self::assertResponseStatusCodeSame(201);
    }
}
