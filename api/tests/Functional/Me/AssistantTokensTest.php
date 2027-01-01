<?php

declare(strict_types=1);

namespace App\Tests\Functional\Me;

use App\Tests\Functional\ApiTestCase;

final class AssistantTokensTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASession(): void
    {
        foreach ([
            ['GET', '/api/me/assistant-tokens', null],
            ['POST', '/api/me/assistant-tokens', ['label' => 'Claude']],
            ['DELETE', '/api/me/assistant-tokens/'.self::UNKNOWN, null],
        ] as [$method, $path, $body]) {
            $this->call($method, $path, $body);
            self::assertResponseStatusCodeSame(401, $method.' '.$path);
        }
    }

    public function testCreateListAndRevokeAToken(): void
    {
        $this->signUp('parent@example.org');

        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude sur mon ordinateur']);
        self::assertResponseStatusCodeSame(201);
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));
        $created = $this->json();
        self::assertIsString($created['token']);
        self::assertIsString($created['id']);
        self::assertSame('Claude sur mon ordinateur', $created['label']);

        $this->call('GET', '/api/me/assistant-tokens');
        self::assertResponseIsSuccessful();
        $list = $this->json();
        self::assertSame([[$created['id'], 'Claude sur mon ordinateur', $created['createdAt'], $created['expiresAt'], null]], array_map(
            static fn (array $token): array => [$token['id'], $token['label'], $token['createdAt'], $token['expiresAt'], $token['lastUsedAt']],
            $list,
        ));
        self::assertArrayNotHasKey('token', $list[0]);
        self::assertStringNotContainsString($created['token'], (string) $this->client->getResponse()->getContent());

        // l'assistant s'en sert : le dernier usage est noté
        $this->client->request('GET', '/api/courses', server: ['HTTP_AUTHORIZATION' => 'Bearer '.$created['token']]);
        self::assertResponseIsSuccessful();
        $this->call('GET', '/api/me/assistant-tokens');
        self::assertIsString($this->json()[0]['lastUsedAt']);

        $this->call('GET', '/api/me/export');
        self::assertSame([$created['id']], array_column($this->json()['assistantTokens'], 'id'));
        self::assertStringNotContainsString($created['token'], (string) $this->client->getResponse()->getContent());

        $this->call('DELETE', '/api/me/assistant-tokens/'.$created['id']);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/me/assistant-tokens');
        self::assertSame([], $this->json());
        $this->call('DELETE', '/api/me/assistant-tokens/'.$created['id']);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheLabelIsChecked(): void
    {
        $this->signUp('parent@example.org');

        foreach (['', '   ', str_repeat('a', 61)] as $label) {
            $this->call('POST', '/api/me/assistant-tokens', ['label' => $label]);
            self::assertResponseStatusCodeSame(400);
            self::assertSame('label', $this->json()['violations'][0]['field']);
        }
        $this->call('POST', '/api/me/assistant-tokens', []);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude', 'scope' => 'all']);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', '/api/me/assistant-tokens', 'label=Claude', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testThePrivacyPolicyAndTheRoleComeFirst(): void
    {
        $this->logIn('parent@example.org');
        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);

        $this->call('PATCH', '/api/me', ['privacyAccepted' => true]);
        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);
    }

    public function testFiveTokensAtMost(): void
    {
        $this->signUp('enseignante@example.org', 'teacher');
        for ($i = 1; $i <= 5; ++$i) {
            $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Jeton '.$i]);
            self::assertResponseStatusCodeSame(201);
        }

        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Jeton 6']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-assistant-tokens', $this->json()['type']);
        $this->call('GET', '/api/me/assistant-tokens');
        // créés dans la même seconde : l'ordre entre eux n'est pas fixé
        self::assertEqualsCanonicalizing(['Jeton 1', 'Jeton 2', 'Jeton 3', 'Jeton 4', 'Jeton 5'], array_column($this->json(), 'label'));
    }

    public function testAnotherAdultCannotRevokeIt(): void
    {
        $this->signUp('parent@example.org');
        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude']);
        $id = $this->json()['id'];
        self::assertIsString($id);

        $this->client->getCookieJar()->clear();
        $this->signUp('autre@example.org');
        $this->call('GET', '/api/me/assistant-tokens');
        self::assertSame([], $this->json());
        $this->call('DELETE', '/api/me/assistant-tokens/'.$id);
        self::assertResponseStatusCodeSame(404);
    }
}
