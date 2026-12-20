<?php

declare(strict_types=1);

namespace App\Tests\Functional\Classrooms;

use App\Tests\Functional\ApiTestCase;
use Symfony\Component\BrowserKit\Cookie as BrowserCookie;

/**
 * Les postes de classe (étape 8c) : chaque statut du contrat, réponses vérifiées contre oas/.
 */
final class ClassPostsTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    /** Le code de la classe créée par classroomWithLeo(). */
    private string $joinCode = '';

    public function testWithoutASessionOrADeviceKey(): void
    {
        $classroom = '/api/classrooms/'.self::UNKNOWN;
        foreach ([
            ['POST', $classroom.'/post-codes', null],
            ['GET', $classroom.'/devices', null],
            ['DELETE', $classroom.'/devices/'.self::UNKNOWN, null],
            ['PUT', $classroom.'/children/'.self::UNKNOWN.'/pin', ['pin' => '2580']],
            ['GET', '/api/devices/me/classrooms', null],
            ['POST', '/api/devices/me/classrooms/'.self::UNKNOWN.'/children/'.self::UNKNOWN.'/unlock', ['pin' => '2580']],
        ] as [$method, $path, $body]) {
            $this->call($method, $path, $body);
            self::assertResponseStatusCodeSame(401, $method.' '.$path);
        }
    }

    public function testATeacherPreparesAPostAndAPupilOpensTheirGame(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();

        $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');
        self::assertResponseStatusCodeSame(201);
        $code = $this->stringField('code');
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));

        $this->call('POST', '/api/devices/class-posts', ['postCode' => strtolower($code), 'label' => 'Salle info, poste 3']);
        self::assertResponseStatusCodeSame(201);
        $post = $this->json();
        self::assertNotNull($this->client->getCookieJar()->get('rq_device', '/api'));
        self::assertSame(['id' => $classroom, 'name' => 'CM2 B', 'pupils' => [['childId' => $leo, 'displayName' => 'Léo B.', 'hasPin' => true, 'pinKind' => 'digits', 'blocked' => false]]], $post['classroom']);

        $this->call('GET', '/api/devices/me/classrooms');
        self::assertResponseIsSuccessful();
        self::assertSame([$post['classroom']], $this->json());

        $this->call('POST', '/api/devices/me/classrooms/'.$classroom.'/children/'.$leo.'/unlock', ['pin' => '2580']);
        self::assertResponseIsSuccessful();
        $opened = $this->json();
        self::assertSame([$post['deviceId'], true, $leo, true, $classroom, null], [$opened['deviceId'], $opened['shared'], $opened['child']['id'], $opened['child']['unlocked'], $opened['child']['classroomId'], $opened['save']]);
        $this->call('GET', '/api/devices/me/children');
        self::assertSame([$classroom], array_column($this->json(), 'classroomId'));

        $this->call('GET', '/api/classrooms/'.$classroom.'/devices');
        self::assertResponseIsSuccessful();
        $posts = $this->json();
        self::assertSame([[$post['deviceId'], 'Salle info, poste 3']], array_map(static fn (array $one): array => [$one['deviceId'], $one['label']], $posts));
        self::assertNotNull($posts[0]['lastUsedAt']);
        // l'export de l'enseignant porte les postes de chaque classe, comme le dit la confidentialité
        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        self::assertSame([$posts], array_column($this->json()['classrooms'], 'posts'));

        $this->call('DELETE', '/api/classrooms/'.$classroom.'/devices/'.$post['deviceId']);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/classrooms/'.$classroom.'/devices');
        self::assertSame([], $this->json());
        // poste oublié : sa clé ne donne plus accès à rien
        $this->call('GET', '/api/devices/me/classrooms');
        self::assertResponseStatusCodeSame(401);
    }

    public function testWrongPinsBlockThePupilAndTheTeacherUnblocksThem(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        $this->preparePost($classroom);
        $unlock = '/api/devices/me/classrooms/'.$classroom.'/children/'.$leo.'/unlock';

        for ($left = 4; $left >= 0; --$left) {
            $this->call('POST', $unlock, ['pin' => '1357']);
            self::assertResponseStatusCodeSame(403);
            self::assertSame(['/problems/wrong-pin', $left], [$this->json()['type'], $this->json()['attemptsLeft']]);
        }
        $this->call('POST', $unlock, ['pin' => '2580']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/pupil-blocked', $this->json()['type']);
        self::assertArrayNotHasKey('attemptsLeft', $this->json());
        $this->call('GET', '/api/classrooms/'.$classroom);
        self::assertTrue($this->json()['children'][0]['blocked']);

        $this->call('PUT', '/api/classrooms/'.$classroom.'/children/'.$leo.'/pin', ['pin' => '4826']);
        self::assertResponseStatusCodeSame(204);
        $this->call('POST', $unlock, ['pin' => '4826']);
        self::assertResponseIsSuccessful();
    }

    public function testAPupilLinkedByTheClassroomUnlocksThroughTheClassroomCounter(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        $this->preparePost($classroom);
        $this->call('POST', '/api/devices/me/classrooms/'.$classroom.'/children/'.$leo.'/unlock', ['pin' => '2580']);
        self::assertResponseIsSuccessful();
        $unlock = '/api/devices/me/children/'.$leo.'/unlock';

        for ($left = 4; $left >= 0; --$left) {
            $this->call('POST', $unlock, ['pin' => '1357']);
            self::assertSame(['/problems/wrong-pin', $left], [$this->json()['type'], $this->json()['attemptsLeft']]);
        }
        $this->call('POST', $unlock, ['pin' => '2580']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/pupil-blocked', $this->json()['type']);
        // bloqué en classe, son profil reste sur le poste
        $this->call('GET', '/api/devices/me/children');
        self::assertSame([$leo], array_column($this->json(), 'id'));
    }

    public function testInvalidRequestsAreRefused(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        $pin = '/api/classrooms/'.$classroom.'/children/'.$leo.'/pin';

        $this->call('PUT', $pin, ['pin' => '1234']);
        self::assertResponseStatusCodeSame(400);
        $this->call('PUT', $pin, ['code' => '4826']);
        self::assertResponseStatusCodeSame(400);
        $this->call('PUT', $pin, 'pin=4826', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('POST', '/api/devices/class-posts', ['postCode' => 'K7MP4QX0']);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', '/api/devices/class-posts', ['postCode' => 'K7MP4QXR', 'shared' => true]);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', '/api/devices/class-posts', 'postCode=K7MP4QXR', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        // code bien formé, mais inconnu
        $this->call('POST', '/api/devices/class-posts', ['postCode' => 'K7MP4QXR']);
        self::assertResponseStatusCodeSame(404);

        $this->preparePost($classroom);
        $unlock = '/api/devices/me/classrooms/'.$classroom.'/children/'.$leo.'/unlock';
        $this->call('POST', $unlock, ['pin' => '']);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', $unlock, 'pin=2580', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testUnknownOrInvisibleResourcesAreNotFound(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        $this->preparePost($classroom);

        foreach ([
            ['POST', '/api/classrooms/'.self::UNKNOWN.'/post-codes', null],
            ['GET', '/api/classrooms/'.self::UNKNOWN.'/devices', null],
            ['DELETE', '/api/classrooms/'.$classroom.'/devices/'.self::UNKNOWN, null],
            ['PUT', '/api/classrooms/'.$classroom.'/children/'.self::UNKNOWN.'/pin', ['pin' => '4826']],
            // une classe que ce poste ne porte pas, un enfant pas dans la classe
            ['POST', '/api/devices/me/classrooms/'.self::UNKNOWN.'/children/'.$leo.'/unlock', ['pin' => '2580']],
            ['POST', '/api/devices/me/classrooms/'.$classroom.'/children/'.self::UNKNOWN.'/unlock', ['pin' => '2580']],
        ] as [$method, $path, $body]) {
            $this->call($method, $path, $body);
            self::assertResponseStatusCodeSame(404, $method.' '.$path);
        }

        // le parent de l'élève, un autre enseignant : la classe leur est invisible
        foreach (['parent@example.org', 'autre@example.org'] as $email) {
            'parent@example.org' === $email ? $this->logIn($email) : $this->signUp($email, 'teacher');
            foreach ([['POST', '/post-codes', null], ['GET', '/devices', null], ['PUT', '/children/'.$leo.'/pin', ['pin' => '4826']]] as [$method, $suffix, $body]) {
                $this->call($method, '/api/classrooms/'.$classroom.$suffix, $body);
                self::assertResponseStatusCodeSame(404, $email.' '.$suffix);
            }
        }
    }

    public function testAPupilWithoutAPinCannotOpen(): void
    {
        [$classroom] = $this->classroomWithLeo();
        $this->signUp('voisin@example.org');
        $this->call('POST', '/api/children', ['pseudo' => 'Tom', 'level' => 'cm2', 'avatar' => '🐼']);
        $tom = $this->stringField('id');
        $this->joinAs($tom, 'Tom R.');
        $this->logIn('prof@example.org');
        $this->preparePost($classroom);

        $this->call('POST', '/api/devices/me/classrooms/'.$classroom.'/children/'.$tom.'/unlock', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/pin-not-set', $this->json()['type']);
    }

    public function testAFamilyDeviceIsNotAClassPost(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        $this->logIn('parent@example.org');
        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->stringField('code')]);
        self::assertResponseStatusCodeSame(201);
        $this->logIn('prof@example.org');
        $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');

        $this->call('POST', '/api/devices/class-posts', ['postCode' => $this->stringField('code')]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/family-device', $this->json()['type']);
    }

    public function testPostCodesAreLimited(): void
    {
        [$classroom] = $this->classroomWithLeo();
        for ($i = 0; $i < 20; ++$i) {
            $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');
            self::assertResponseStatusCodeSame(201);
        }

        $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');
        self::assertResponseStatusCodeSame(429);
    }

    public function testNewPinsOfAPupilAreLimited(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo();
        // chaque nouveau code envoie un e-mail à chaque parent : 10 par jour par enseignant et par élève
        for ($i = 0; $i < 10; ++$i) {
            $this->call('PUT', '/api/classrooms/'.$classroom.'/children/'.$leo.'/pin', ['pin' => '4826']);
            self::assertResponseStatusCodeSame(204);
        }

        $this->call('PUT', '/api/classrooms/'.$classroom.'/children/'.$leo.'/pin', ['pin' => '4826']);
        self::assertResponseStatusCodeSame(429);
    }

    public function testPreparingAttemptsAreLimited(): void
    {
        for ($i = 0; $i < 120; ++$i) {
            $this->request('POST', '/api/devices/class-posts', ['postCode' => 'K7MP4QXR']);
        }

        $this->call('POST', '/api/devices/class-posts', ['postCode' => 'K7MP4QXR']);
        self::assertResponseStatusCodeSame(429);
    }

    public function testUnlockAttemptsAreLimited(): void
    {
        $this->client->getCookieJar()->set(new BrowserCookie('rq_device', str_repeat('A', 43), path: '/api'));
        $unlock = '/api/devices/me/classrooms/'.self::UNKNOWN.'/children/'.self::UNKNOWN.'/unlock';
        // 100 par appareil (la limite par adresse, 300, est plus large) ; un appareil inconnu est compté aussi
        for ($i = 0; $i < 100; ++$i) {
            $this->request('POST', $unlock, ['pin' => '2580']);
        }

        $this->call('POST', $unlock, ['pin' => '2580']);
        self::assertResponseStatusCodeSame(429);
    }

    /**
     * L'enseignant crée « CM2 B » ; le parent y rattache Léo (code 2580) sous « Léo B. ». L'enseignant est connecté à
     * la fin.
     *
     * @return array{string, string} la classe, Léo
     */
    private function classroomWithLeo(): array
    {
        $this->signUp('prof@example.org', 'teacher');
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 B', 'subjects' => null]);
        self::assertResponseStatusCodeSame(201);
        $classroom = $this->stringField('id');
        $this->joinCode = $this->stringField('joinCode');

        $this->signUp('parent@example.org');
        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        $leo = $this->stringField('id');
        $this->call('PUT', '/api/children/'.$leo.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(204);
        $this->joinAs($leo, 'Léo B.');

        $this->logIn('prof@example.org');

        return [$classroom, $leo];
    }

    private function joinAs(string $childId, string $displayName): void
    {
        $this->call('POST', '/api/children/'.$childId.'/classrooms', ['joinCode' => $this->joinCode, 'displayName' => $displayName]);
        self::assertResponseStatusCodeSame(201);
    }

    /**
     * Prépare ce navigateur comme poste de la classe (l'enseignant est connecté).
     */
    private function preparePost(string $classroom): void
    {
        $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');
        $this->call('POST', '/api/devices/class-posts', ['postCode' => $this->stringField('code')]);
        self::assertResponseStatusCodeSame(201);
    }

    private function stringField(string $field): string
    {
        $value = $this->json()[$field] ?? null;
        self::assertIsString($value);

        return $value;
    }
}
