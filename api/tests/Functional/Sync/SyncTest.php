<?php

declare(strict_types=1);

namespace App\Tests\Functional\Sync;

use App\Domain\Sync\SaveData;
use App\Tests\Functional\ApiTestCase;
use App\Tests\SaveExample;

final class SyncTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutADeviceKey(): void
    {
        $this->call('GET', '/api/sync/'.self::UNKNOWN);
        self::assertResponseStatusCodeSame(401);
        $this->call('PUT', '/api/sync/'.self::UNKNOWN, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseStatusCodeSame(401);
    }

    public function testReadMergeAndWrite(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $sync = '/api/sync/'.$leo;

        $this->call('GET', $sync);
        self::assertResponseStatusCodeSame(204);

        $this->call('PUT', $sync, ['baseVersion' => 0, 'data' => SaveExample::data(100)]);
        self::assertResponseIsSuccessful();
        self::assertSame(1, $this->json()['version']);
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));

        $this->call('GET', $sync);
        self::assertResponseIsSuccessful();
        self::assertSame(1, $this->json()['version']);
        self::assertEquals(json_decode(SaveExample::json(100)), json_decode((string) $this->client->getResponse()->getContent())->data);
        // un objet vide reste un objet
        self::assertStringContainsString('"worlds":{}', (string) $this->client->getResponse()->getContent());

        // écrite ailleurs depuis la lecture : la copie actuelle, à fusionner
        $this->call('PUT', $sync, ['baseVersion' => 0, 'data' => SaveExample::data(200)]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/save-conflict', $this->json()['type']);
        self::assertSame(1, $this->json()['current']['version']);
        self::assertSame(100, $this->json()['current']['data']['state']['xp']);

        $this->call('PUT', $sync, ['baseVersion' => 1, 'data' => SaveExample::data(300)]);
        self::assertResponseIsSuccessful();
        self::assertSame(2, $this->json()['version']);

        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertNotNull($this->json()[0]['lastSyncAt']);

        // un autre appareil relié reçoit la copie du serveur
        $this->client->getCookieJar()->expire('rq_device', '/api');
        $this->pair($leo);
        self::assertSame(2, $this->json()['save']['version']);
        self::assertSame(300, $this->json()['save']['data']['state']['xp']);

        $this->call('GET', '/api/me/export');
        self::assertSame(2, $this->json()['children'][0]['save']['version']);
    }

    public function testAnInvalidSave(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        $sync = '/api/sync/'.$leo;
        $negative = SaveExample::data();
        $negative['state']['xp'] = -1;

        foreach ([
            [],
            ['data' => SaveExample::data()],
            ['baseVersion' => -1, 'data' => SaveExample::data()],
            ['baseVersion' => 0, 'data' => 'texte'],
            ['baseVersion' => 0, 'data' => SaveExample::data(), 'device' => 'tablette'],
            ['baseVersion' => 0, 'data' => ['xp' => 3]],
        ] as $body) {
            $this->call('PUT', $sync, $body);
            self::assertResponseStatusCodeSame(400, (string) json_encode($body));
        }

        $this->call('PUT', $sync, ['baseVersion' => 0, 'data' => $negative]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('/problems/validation', $this->json()['type']);
        self::assertSame('data.state.xp', $this->json()['violations'][0]['field']);

        $this->call('PUT', $sync, 'baseVersion=0', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('GET', $sync);
        self::assertResponseStatusCodeSame(204);
    }

    public function testASaveOverTheMaximumSize(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);
        // 100 chapitres de 100 mondes : permis par le schéma, mais plus de 256 Ko
        $data = SaveExample::data();
        $data['state']['packs'] = [];
        for ($pack = 0; $pack < 100; ++$pack) {
            $worlds = [];
            for ($world = 0; $world < 100; ++$world) {
                $worlds['monde-'.$world] = ['stars' => 3, 'accuracy' => 0.85, 'completed' => true];
            }
            $data['state']['packs']['5e/maths/chapitre-'.$pack] = ['worlds' => $worlds, 'lastPlayed' => 1765100500000];
        }
        self::assertGreaterThan(SaveData::MAX_BYTES, \strlen((string) json_encode($data)));

        $this->call('PUT', '/api/sync/'.$leo, ['baseVersion' => 0, 'data' => $data]);

        self::assertResponseStatusCodeSame(413);
    }

    public function testOnASharedPostOnlyTheUnlockedChildSyncs(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $zoe = $this->createChild('Zoé');
        $this->pair($leo, shared: true);

        $this->call('GET', '/api/sync/'.$zoe);
        self::assertResponseStatusCodeSame(403);

        // Zoé arrive sur le poste : Léo est verrouillé
        $this->pair($zoe);
        $this->call('GET', '/api/sync/'.$leo);
        self::assertResponseStatusCodeSame(403);
        $this->call('PUT', '/api/sync/'.$leo, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseStatusCodeSame(403);
        $this->call('PUT', '/api/sync/'.$zoe, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseIsSuccessful();
    }

    public function testSyncsAreLimited(): void
    {
        $this->newParent();
        $leo = $this->createChild('Léo');
        $this->pair($leo);

        for ($i = 0; $i < 30; ++$i) {
            $this->request('GET', '/api/sync/'.$leo);
            self::assertResponseStatusCodeSame(204);
        }
        $this->call('PUT', '/api/sync/'.$leo, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseStatusCodeSame(429);
        $this->call('GET', '/api/sync/'.$leo);
        self::assertResponseStatusCodeSame(429);
        self::assertTrue($this->client->getResponse()->headers->has('Retry-After'));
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
