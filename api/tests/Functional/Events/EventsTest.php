<?php

declare(strict_types=1);

namespace App\Tests\Functional\Events;

use App\Tests\Functional\ApiTestCase;
use App\Tests\SaveExample;
use Doctrine\DBAL\Connection;
use Symfony\Component\Uid\Uuid;

final class EventsTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutADeviceKeyOrASession(): void
    {
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/events', ['events' => [$this->mistake()]]);
        self::assertResponseStatusCodeSame(401);
        // le chapitre est donné, pour que le 401 ne dépende pas de la validation de la requête
        foreach (['/progress', '/activity', '/chapter-stats', '/mistakes?pack=5e/maths/fractions'] as $query) {
            $this->call('GET', '/api/children/'.self::UNKNOWN.$query);
            self::assertResponseStatusCodeSame(401, $query);
        }
    }

    public function testTheGameSendsEventsAndTheParentFollows(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $mistake = $this->mistake('2026-12-07T10:00:00.250Z');
        $session = ['id' => Uuid::v4()->toRfc4122(), 'type' => 'session', 'at' => '2026-12-07T09:50:00Z', 'pack' => '5e/maths/fractions', 'world' => 'monde-1', 'seconds' => 600];

        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [$mistake, $session]]);
        self::assertResponseStatusCodeSame(202);
        self::assertSame(['accepted' => 2, 'duplicates' => 0, 'ignored' => 0], $this->json());
        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [$mistake]]);
        self::assertSame(['accepted' => 0, 'duplicates' => 1, 'ignored' => 0], $this->json());
        $this->call('PUT', '/api/sync/'.$leo, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseIsSuccessful();

        $this->call('GET', '/api/children/'.$leo.'/progress');
        self::assertResponseIsSuccessful();
        $progress = $this->json();
        self::assertSame(1, $progress['save']['version']);
        self::assertSame([['day' => '2026-12-07', 'seconds' => 600]], $progress['playTime']);
        self::assertSame([['id' => $mistake['id'], 'type' => 'mistake', 'at' => '2026-12-07T10:00:00Z', 'pack' => '5e/maths/fractions', 'exercise' => self::UNKNOWN, 'given' => '3/4']], $progress['mistakes']);
        self::assertSame([['5e/anglais/present-simple', 'monde-1', 3, true]], array_map(static fn (array $w): array => [$w['pack'], $w['world'], $w['stars'], $w['completed']], $progress['worlds']));

        $this->call('GET', '/api/children/'.$leo.'/progress?before='.rawurlencode('2026-12-07T10:00:00Z'));
        self::assertSame([], $this->json()['mistakes']);
        $this->call('GET', '/api/children/'.$leo.'/progress?before=hier');
        self::assertResponseStatusCodeSame(400);
        $this->call('GET', '/api/children/'.self::UNKNOWN.'/progress');
        self::assertResponseStatusCodeSame(404);

        $this->call('GET', '/api/me/export');
        self::assertCount(2, $this->json()['children'][0]['events']);
        self::assertCount(1, $this->json()['children'][0]['worlds']);
    }

    public function testAnInvalidBatch(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $events = '/api/children/'.$leo.'/events';
        $session = ['id' => Uuid::v4()->toRfc4122(), 'type' => 'session', 'at' => '2026-12-07T09:50:00Z', 'pack' => '5e/maths/fractions', 'world' => 'monde-1', 'seconds' => 0];

        foreach ([[], ['events' => []], ['events' => array_fill(0, 101, $this->mistake())], ['events' => [$this->mistake()], 'device' => 'tablette']] as $body) {
            $this->call('POST', $events, $body);
            self::assertResponseStatusCodeSame(400);
        }
        $this->call('POST', $events, ['events' => [$this->mistake(), $session]]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('events[1].seconds', $this->json()['violations'][0]['field']);
        $this->call('POST', $events, ['events' => [$this->mistake(new \DateTimeImmutable('+2 days')->format('Y-m-d\TH:i:s\Z'))]]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('events[0].at', $this->json()['violations'][0]['field']);
        $this->call('POST', $events, 'events=1', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testTheParentSeesEachChapterOverAPeriod(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $ago = static fn (string $time): string => new \DateTimeImmutable($time)->format('Y-m-d\TH:i:s\Z');
        $other = 'ae931ff5-fbc7-4387-8239-94f8b18750c9';
        // la même date pour l'erreur et la borne « before » : deux appels à $ago() peuvent tomber sur deux secondes
        $twoDaysAgo = $ago('-2 days');
        $events = [
            // cette semaine : 2 erreurs sur le même exercice, 1 sur un autre, 10 réponses dont 6 justes
            $this->mistake($ago('-1 day')),
            $this->mistake($twoDaysAgo),
            ['exercise' => $other] + $this->mistake($ago('-3 days')),
            $this->session($ago('-1 day'), 600, 10, 6),
            // une session d'un jeu d'avant les comptes : du temps de jeu, pas de réussite
            $this->session($ago('-2 days'), 300),
            // la semaine d'avant
            $this->mistake($ago('-10 days')),
            $this->session($ago('-10 days'), 900, 20, 10),
            // un autre chapitre, il y a longtemps
            ['pack' => '4e/anglais/present-simple'] + $this->mistake($ago('-60 days')),
        ];
        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => $events]);
        self::assertSame(['accepted' => 8, 'duplicates' => 0, 'ignored' => 0], $this->json());

        $this->call('GET', '/api/children/'.$leo.'/chapter-stats?days=7');
        self::assertResponseIsSuccessful();
        self::assertSame(['days' => 7, 'chapters' => [[
            'pack' => '5e/maths/fractions', 'mistakes' => 3, 'repeatedExercises' => 1, 'answered' => 10, 'correct' => 6, 'seconds' => 900,
            'previous' => ['mistakes' => 1, 'answered' => 20, 'correct' => 10],
        ]]], $this->json());

        $this->call('GET', '/api/children/'.$leo.'/chapter-stats');
        $all = $this->json();
        self::assertNull($all['days']);
        self::assertSame(['4e/anglais/present-simple' => [1, null], '5e/maths/fractions' => [4, null]], array_column(array_map(static fn (array $c): array => [$c['pack'], [$c['mistakes'], $c['previous']]], $all['chapters']), 1, 0));

        $this->call('GET', '/api/children/'.$leo.'/mistakes?pack=5e/maths/fractions&days=7');
        self::assertResponseIsSuccessful();
        self::assertCount(3, $this->json()['mistakes']);
        $this->call('GET', '/api/children/'.$leo.'/mistakes?pack=5e/maths/fractions&before='.rawurlencode($twoDaysAgo));
        self::assertCount(2, $this->json()['mistakes']); // il y a 3 jours et 10 jours

        $this->call('GET', '/api/me/export');
        $sessions = array_values(array_filter($this->json()['children'][0]['events'], static fn (array $e): bool => 'session' === $e['type']));
        self::assertSame([[20, 10], [null, null], [10, 6]], array_map(static fn (array $e): array => [$e['answered'] ?? null, $e['correct'] ?? null], $sessions));

        foreach (['/chapter-stats?days=14', '/mistakes', '/mistakes?pack=fractions', '/mistakes?pack=5e/maths/fractions&days=1', '/mistakes?pack=5e/maths/fractions&before=hier'] as $query) {
            $this->call('GET', '/api/children/'.$leo.$query);
            self::assertResponseStatusCodeSame(400, $query);
        }
        $this->call('GET', '/api/children/'.$leo.'/activity?days=7');
        self::assertResponseIsSuccessful();
        self::assertSame(600 + 300, array_sum(array_column($this->json()['days'], 'seconds')));
        $this->call('GET', '/api/children/'.$leo.'/activity');
        self::assertSame(600 + 300 + 900, array_sum(array_column($this->json()['days'], 'seconds')));
        $this->call('GET', '/api/children/'.$leo.'/activity?days=14');
        self::assertResponseStatusCodeSame(400);

        $this->call('GET', '/api/children/'.self::UNKNOWN.'/chapter-stats');
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/children/'.self::UNKNOWN.'/activity');
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/children/'.self::UNKNOWN.'/mistakes?pack=5e/maths/fractions');
        self::assertResponseStatusCodeSame(404);
    }

    public function testASessionCountsAtMostAsManyRightAnswersAsAnswers(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $events = '/api/children/'.$leo.'/events';

        $this->call('POST', $events, ['events' => [$this->session('2026-12-07T09:50:00Z', 600, 5, 6)]]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('events[0].correct', $this->json()['violations'][0]['field']);
        $this->call('POST', $events, ['events' => [['answered' => 5] + $this->session('2026-12-07T09:50:00Z', 600)]]);
        self::assertResponseStatusCodeSame(400); // l'un sans l'autre
        $this->call('POST', $events, ['events' => [$this->session('2026-12-07T09:50:00Z', 600, 501, 0)]]);
        self::assertResponseStatusCodeSame(400);
    }

    public function testALockedChildKeepsItsEvents(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $zoe = $this->createChild('Zoé');
        $this->pair($leo);
        $this->pair($zoe);

        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [$this->mistake()]]);
        self::assertResponseStatusCodeSame(403);
    }

    public function testBatchesAreLimited(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);

        for ($i = 0; $i < 30; ++$i) {
            $this->request('POST', '/api/children/'.$leo.'/events', ['events' => [$this->mistake()]]);
            self::assertResponseStatusCodeSame(202);
        }
        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [$this->mistake()]]);
        self::assertResponseStatusCodeSame(429);
    }

    /**
     * @return array<string, string>
     */
    private function mistake(string $at = '2026-12-07T10:00:00Z'): array
    {
        return ['id' => Uuid::v4()->toRfc4122(), 'type' => 'mistake', 'at' => $at, 'pack' => '5e/maths/fractions', 'exercise' => self::UNKNOWN, 'given' => '3/4'];
    }

    /**
     * @return array<string, int|string>
     */
    private function session(string $at, int $seconds, ?int $answered = null, ?int $correct = null): array
    {
        $session = ['id' => Uuid::v4()->toRfc4122(), 'type' => 'session', 'at' => $at, 'pack' => '5e/maths/fractions', 'world' => 'monde-1', 'seconds' => $seconds];

        return null === $answered ? $session : $session + ['answered' => $answered, 'correct' => (int) $correct];
    }

    private function newParent(): void
    {
        $this->signUp('parent@example.org');
    }

    private function createChild(string $pseudo): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('PUT', '/api/children/'.$id.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(204);
        // profil créé bien avant les événements des tests (un événement daté d'avant l'enfant est ignoré)
        $connection = self::getContainer()->get(Connection::class);
        self::assertInstanceOf(Connection::class, $connection);
        $connection->executeStatement("UPDATE child SET created_at = '2020-01-01' WHERE id = ?", [$id]);

        return $id;
    }

    private function pair(string $childId): void
    {
        $this->call('POST', '/api/children/'.$childId.'/pairing-codes');
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code']]);
        self::assertResponseStatusCodeSame(201);
    }
}
