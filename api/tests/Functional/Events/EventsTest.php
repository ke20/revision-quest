<?php

declare(strict_types=1);

namespace App\Tests\Functional\Events;

use App\Tests\Functional\ApiTestCase;
use App\Tests\SaveExample;
use Symfony\Component\Uid\Uuid;

final class EventsTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutADeviceKeyOrASession(): void
    {
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/events', ['events' => [$this->mistake()]]);
        self::assertResponseStatusCodeSame(401);
        $this->call('GET', '/api/children/'.self::UNKNOWN.'/progress');
        self::assertResponseStatusCodeSame(401);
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
        self::assertSame(['accepted' => 2, 'duplicates' => 0], $this->json());
        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [$mistake]]);
        self::assertSame(['accepted' => 0, 'duplicates' => 1], $this->json());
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

    private function newParent(): void
    {
        $this->logIn('parent@example.org');
        $this->call('PATCH', '/api/me', ['privacyAccepted' => true]);
        self::assertResponseIsSuccessful();
    }

    private function createChild(string $pseudo): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('PUT', '/api/children/'.$id.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(204);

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
