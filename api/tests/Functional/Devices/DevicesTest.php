<?php

declare(strict_types=1);

namespace App\Tests\Functional\Devices;

use App\Tests\Functional\ApiTestCase;
use Symfony\Component\BrowserKit\Cookie as BrowserCookie;
use Symfony\Component\HttpFoundation\Cookie;

final class DevicesTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASession(): void
    {
        $child = '/api/children/'.self::UNKNOWN;
        foreach (["POST {$child}/pairing-codes", "POST {$child}/login-card", "DELETE {$child}/login-card", "GET {$child}/devices", 'DELETE /api/devices/'.self::UNKNOWN] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(401, $route);
        }
        $this->call('PATCH', '/api/devices/'.self::UNKNOWN, ['label' => 'Tablette']);
        self::assertResponseStatusCodeSame(401);
        $this->call('PUT', $child.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(401);
    }

    public function testWithoutADeviceKey(): void
    {
        $child = '/api/devices/me/children/'.self::UNKNOWN;
        foreach (['GET /api/devices/me/children', 'DELETE /api/devices/me', 'POST /api/devices/me/lock', "DELETE {$child}"] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(401, $route);
        }
        $this->call('POST', $child.'/unlock', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(401);

        $this->client->getCookieJar()->set(new BrowserCookie('rq_device', str_repeat('A', 43), path: '/api'));
        $this->call('GET', '/api/devices/me/children');
        self::assertResponseStatusCodeSame(401);
    }

    public function testPairADeviceWithAParentCode(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');

        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        self::assertResponseStatusCodeSame(201);
        $code = $this->json();
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));

        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $code['code'], 'label' => 'Tablette']);
        self::assertResponseStatusCodeSame(201);
        $paired = $this->json();
        self::assertSame(['id' => $leo, 'pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊', 'unlocked' => true, 'hasPin' => true, 'pinKind' => 'digits', 'classroomId' => null], $paired['child']);
        self::assertFalse($paired['shared']);
        self::assertNull($paired['save']);
        $cookie = $this->deviceCookie();
        self::assertTrue($cookie->isHttpOnly());
        self::assertSame(Cookie::SAMESITE_STRICT, $cookie->getSameSite());
        self::assertSame('/api', $cookie->getPath());
        self::assertGreaterThan(new \DateTimeImmutable('+399 days')->getTimestamp(), $cookie->getExpiresTime());

        $this->call('GET', '/api/devices/me/children');
        self::assertResponseIsSuccessful();
        self::assertSame([$paired['child']], $this->json());

        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertResponseIsSuccessful();
        $devices = $this->json();
        self::assertSame([$paired['deviceId']], array_column($devices, 'id'));
        self::assertSame('Tablette', $devices[0]['label']);
        self::assertNull($devices[0]['lastSyncAt']);

        // le code ne sert qu'une fois, même tapé autrement
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => strtolower(substr($code['code'], 0, 4).' '.substr($code['code'], 4))]);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheSameDeviceCarriesTwoChildren(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $zoe = $this->createChild('Zoé');

        $first = $this->pair($leo);
        $second = $this->pair($zoe);

        self::assertSame($first, $second);
        $this->call('GET', '/api/devices/me/children');
        self::assertSame(['Léo', 'Zoé'], array_column($this->json(), 'pseudo'));
    }

    public function testPairWithTheLoginCard(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');

        $this->call('POST', '/api/children/'.$leo.'/login-card');
        self::assertResponseStatusCodeSame(201);
        $card = $this->json();

        // la carte ne sert qu'avec le code de l'enfant
        $this->call('POST', '/api/devices/pairings', ['card' => $card['secret'], 'pin' => '1357']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame(['/problems/wrong-pin', 4], [$this->json()['type'], $this->json()['attemptsLeft']]);
        self::assertNull($this->client->getCookieJar()->get('rq_device', '/api'));
        $this->call('POST', '/api/devices/pairings', ['card' => $card['secret'], 'pin' => '2580']);
        self::assertResponseStatusCodeSame(201);
        $this->client->getCookieJar()->expire('rq_device', '/api');
        // le code court, tapé en minuscules et avec un tiret au milieu
        $typed = strtolower(substr($card['code'], 0, 4).'-'.substr($card['code'], 4));
        $this->call('POST', '/api/devices/pairings', ['card' => $typed, 'pin' => '2580']);
        self::assertResponseStatusCodeSame(201);
        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertCount(2, $this->json());

        $this->call('DELETE', '/api/children/'.$leo.'/login-card');
        self::assertResponseStatusCodeSame(204);
        $this->call('POST', '/api/devices/pairings', ['card' => $card['code'], 'pin' => '2580']);
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', '/api/children/'.$leo.'/login-card');
        self::assertResponseStatusCodeSame(204);
    }

    public function testTheCardTellsWhichKeypadToShow(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $this->call('POST', '/api/children/'.$leo.'/login-card');
        $card = $this->json();

        $this->call('POST', '/api/devices/card-lookups', ['card' => $card['secret']]);
        self::assertResponseIsSuccessful();
        self::assertSame(['pinKind' => 'digits'], $this->json());
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));
        // le code court, tapé en minuscules avec une espace ; aucun essai compté, rien de relié
        $this->call('POST', '/api/devices/card-lookups', ['card' => strtolower(substr($card['code'], 0, 4).' '.substr($card['code'], 4))]);
        self::assertSame(['pinKind' => 'digits'], $this->json());
        self::assertNull($this->client->getCookieJar()->get('rq_device', '/api'));

        $this->call('DELETE', '/api/children/'.$leo.'/login-card');
        $this->call('POST', '/api/devices/card-lookups', ['card' => $card['secret']]);
        self::assertResponseStatusCodeSame(404);
    }

    public function testAnInvalidCardLookup(): void
    {
        foreach ([[], ['card' => null], ['card' => 'trop-court'], ['card' => 'B4WT9KHE', 'pin' => '2580']] as $body) {
            $this->call('POST', '/api/devices/card-lookups', $body);
            self::assertResponseStatusCodeSame(400, (string) json_encode($body));
        }
        $this->call('POST', '/api/devices/card-lookups', 'card=B4WT9KHE', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('POST', '/api/devices/card-lookups', ['card' => 'B4WT9KHE']);
        self::assertResponseStatusCodeSame(404);
    }

    public function testAnInvalidPairing(): void
    {
        foreach ([
            [],
            ['pairingCode' => 'K7MP4QXR', 'card' => 'B4WT9KHE', 'pin' => '2580'],
            ['card' => 'B4WT9KHE'],
            ['pairingCode' => 'K7MP4QXR', 'pin' => '2580'],
            ['card' => 'B4WT9KHE', 'pin' => ''],
            ['card' => 'B4WT9KHEB4WT', 'pin' => '2580'],
            ['pairingCode' => 'K7MP--4QXR'],
            ['pairingCode' => 'K7MP4QXRK'],
            ['pairingCode' => 'K7MP4QX0'],
            ['pairingCode' => "K7MP4QXR\n"],
            ['pairingCode' => null],
            ['card' => 'trop-court', 'pin' => '2580'],
            ['pairingCode' => 'K7MP4QXR', 'label' => ' '],
            ['pairingCode' => 'K7MP4QXR', 'label' => str_repeat('é', 41)],
            ['pairingCode' => 'K7MP4QXR', 'childId' => self::UNKNOWN],
        ] as $body) {
            $this->call('POST', '/api/devices/pairings', $body);
            self::assertResponseStatusCodeSame(400, (string) json_encode($body));
        }

        $this->call('POST', '/api/devices/pairings', 'pairingCode=K7MP4QXR', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('POST', '/api/devices/pairings', ['pairingCode' => 'K7MP4QXR']);
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', '/api/devices/pairings', ['card' => 'B4WT9KHE', 'pin' => '2580']);
        self::assertResponseStatusCodeSame(404);
        self::assertNull($this->client->getCookieJar()->get('rq_device', '/api'));
    }

    public function testPairingAttemptsAreLimited(): void
    {
        // les cartes regardées et les liaisons comptent ensemble
        for ($i = 0; $i < 120; ++$i) {
            if (0 === $i % 2) {
                $this->call('POST', '/api/devices/pairings', ['pairingCode' => 'K7MP4QXR']);
            } else {
                $this->call('POST', '/api/devices/card-lookups', ['card' => 'B4WT9KHE']);
            }
            self::assertResponseStatusCodeSame(404);
        }

        $this->call('POST', '/api/devices/pairings', ['pairingCode' => 'K7MP4QXR']);
        self::assertResponseStatusCodeSame(429);
        self::assertGreaterThan(0, (int) $this->client->getResponse()->headers->get('Retry-After'));
        $this->call('POST', '/api/devices/card-lookups', ['card' => 'B4WT9KHE']);
        self::assertResponseStatusCodeSame(429);
    }

    public function testPairingCodesAreLimited(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        for ($i = 0; $i < 20; ++$i) {
            $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
            self::assertResponseStatusCodeSame(201);
        }

        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        self::assertResponseStatusCodeSame(429);
    }

    public function testAnotherFamilyGetsANewKey(): void
    {
        $this->newParent('parent@example.org');
        $home = $this->pair($this->createChild('Léo'));
        $this->newParent('voisin@example.org');

        $other = $this->pair($this->createChild('Tom'));

        self::assertNotSame($home, $other);
        $this->call('GET', '/api/devices/me/children');
        self::assertSame(['Tom'], array_column($this->json(), 'pseudo'));
    }

    public function testTheParentChoosesThePinAndTheCardNeedsIt(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo', pin: null);
        $pin = '/api/children/'.$leo.'/pin';

        $this->call('GET', '/api/children/'.$leo);
        self::assertSame([false, 'digits'], [$this->json()['hasPin'], $this->json()['pinKind']]);
        $this->call('POST', '/api/children/'.$leo.'/login-card');
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/pin-not-set', $this->json()['type']);

        // code au format du niveau : des chiffres en CM2
        foreach ([['pin' => 'zelda42'], ['pin' => '1234'], ['pin' => ''], [], ['pin' => '2580', 'level' => 'cm2']] as $body) {
            $this->call('PUT', $pin, $body);
            self::assertResponseStatusCodeSame(400, (string) json_encode($body));
        }
        $this->call('PUT', $pin, ['pin' => '1234']);
        self::assertSame('pin', $this->json()['violations'][0]['field']);
        $this->call('PUT', $pin, 'pin=2580', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('PUT', '/api/children/'.self::UNKNOWN.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(404);
        $this->call('PUT', $pin, ['pin' => '2580']);
        self::assertResponseStatusCodeSame(204);

        $this->call('GET', '/api/children/'.$leo);
        self::assertTrue($this->json()['hasPin']);
        $this->call('POST', '/api/children/'.$leo.'/login-card');
        self::assertResponseStatusCodeSame(201);
    }

    public function testASharedPost(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $ana = $this->createChild('Ana', '6e', 'ana2013');
        $post = $this->pair($leo, shared: true);
        self::assertTrue($this->json()['shared']);
        $child = '/api/devices/me/children/'.$leo;

        // Ana (6e) arrive : Léo est verrouillé
        $this->pair($ana);
        $this->call('GET', '/api/devices/me/children');
        $state = [];
        foreach ($this->json() as $c) {
            $state[$c['pseudo']] = [$c['unlocked'], $c['hasPin'], $c['pinKind']];
        }
        ksort($state);
        self::assertSame(['Ana' => [true, true, 'mixed'], 'Léo' => [false, true, 'digits']], $state);
        $this->call('DELETE', $child);
        self::assertResponseStatusCodeSame(403);
        $this->call('DELETE', '/api/devices/me');
        self::assertResponseStatusCodeSame(403);

        $this->call('POST', $child.'/unlock', ['pin' => '1357']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame(['/problems/wrong-pin', 4], [$this->json()['type'], $this->json()['attemptsLeft']]);
        foreach ([[], ['pin' => '']] as $body) {
            $this->call('POST', $child.'/unlock', $body);
            self::assertResponseStatusCodeSame(400);
        }
        $this->call('POST', $child.'/unlock', 'pin=2580', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('POST', $child.'/unlock', ['pin' => '2580']);
        self::assertResponseIsSuccessful();
        self::assertTrue($this->json()['unlocked']);

        $this->call('POST', '/api/devices/me/lock');
        self::assertResponseStatusCodeSame(204);
        $this->call('POST', '/api/devices/me/children/'.self::UNKNOWN.'/unlock', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(403);

        $this->call('POST', $child.'/unlock', ['pin' => '2580']);
        $this->call('DELETE', $child);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertSame([], $this->json());
        $this->call('GET', '/api/children/'.$ana.'/devices');
        self::assertSame([[$post, true]], array_map(static fn (array $d): array => [$d['id'], $d['shared']], $this->json()));
    }

    public function testWithoutAPinTheChildCannotUnlock(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo', pin: null);
        $this->pair($leo, shared: true);
        $this->call('POST', '/api/devices/me/lock');

        $this->call('POST', '/api/devices/me/children/'.$leo.'/unlock', ['pin' => '2580']);

        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/pin-not-set', $this->json()['type']);
    }

    public function testUnlockAttemptsAreLimited(): void
    {
        $this->newParent('parent@example.org');
        $this->pair($this->createChild('Léo'), shared: true);
        // un enfant inconnu du poste : refusé sans calculer d'empreinte (rapide), mais compté
        $unknown = '/api/devices/me/children/'.self::UNKNOWN.'/unlock';

        // 100 par appareil (la limite par adresse, 300, est plus large)
        for ($i = 0; $i < 100; ++$i) {
            $this->request('POST', $unknown, ['pin' => '2580']);
        }

        $this->call('POST', $unknown, ['pin' => '2580']);
        self::assertResponseStatusCodeSame(429);
    }

    public function testForgetAFamilyDevice(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $this->pair($leo);

        $this->call('DELETE', '/api/devices/me');

        self::assertResponseStatusCodeSame(204);
        self::assertNull($this->client->getCookieJar()->get('rq_device', '/api'));
        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertSame([], $this->json());
    }

    public function testRenameAndRevokeADevice(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $deviceId = $this->pair($leo);

        $this->call('PATCH', '/api/devices/'.$deviceId, ['label' => ' Tablette chez papa ']);
        self::assertResponseIsSuccessful();
        self::assertSame('Tablette chez papa', $this->json()['label']);
        self::assertSame($deviceId, $this->json()['id']);

        foreach ([[], ['label' => ''], ['label' => null], ['label' => 'Tablette', 'lastSyncAt' => null]] as $body) {
            $this->call('PATCH', '/api/devices/'.$deviceId, $body);
            self::assertResponseStatusCodeSame(400, (string) json_encode($body));
        }
        $this->call('PATCH', '/api/devices/'.$deviceId, 'label=Tablette', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('DELETE', '/api/devices/'.$deviceId);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/children/'.$leo.'/devices');
        self::assertSame([], $this->json());
        // la clé reste reconnue, sans enfant
        $this->call('GET', '/api/devices/me/children');
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json());
        $this->call('DELETE', '/api/devices/'.$deviceId);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheChildAndDevicesOfAnotherAdultAreInvisible(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $deviceId = $this->pair($leo);
        $this->newParent('autre@example.org');

        $child = '/api/children/'.$leo;
        foreach (["POST {$child}/pairing-codes", "POST {$child}/login-card", "DELETE {$child}/login-card", "GET {$child}/devices", 'DELETE /api/devices/'.$deviceId, 'DELETE /api/devices/'.self::UNKNOWN] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(404, $route);
        }
        $this->call('PATCH', '/api/devices/'.$deviceId, ['label' => 'À moi']);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheExportListsTheDevices(): void
    {
        $this->newParent('parent@example.org');
        $leo = $this->createChild('Léo');
        $deviceId = $this->pair($leo);

        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        self::assertSame([$deviceId], array_column($this->json()['children'][0]['devices'], 'id'));
    }

    /**
     * Un adulte connecté qui a accepté la politique de confidentialité.
     */
    private function newParent(string $email): void
    {
        $this->signUp($email);
    }

    /**
     * Un enfant, avec ce code s'il est donné (2580 : des chiffres en CM2).
     */
    private function createChild(string $pseudo, string $level = 'cm2', ?string $pin = '2580'): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => $level, 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);
        if (null !== $pin) {
            $this->call('PUT', '/api/children/'.$id.'/pin', ['pin' => $pin]);
            self::assertResponseStatusCodeSame(204);
        }

        return $id;
    }

    /**
     * Relie l'appareil du client (son cookie rq_device) à cet enfant, par un code du parent connecté.
     */
    private function pair(string $childId, bool $shared = false): string
    {
        $this->call('POST', '/api/children/'.$childId.'/pairing-codes');
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code'], 'shared' => $shared]);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['deviceId'];
        self::assertIsString($id);

        return $id;
    }

    private function deviceCookie(): Cookie
    {
        foreach ($this->client->getResponse()->headers->getCookies() as $cookie) {
            if ('rq_device' === $cookie->getName()) {
                return $cookie;
            }
        }

        self::fail('No rq_device cookie.');
    }
}
