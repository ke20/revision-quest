<?php

declare(strict_types=1);

namespace App\Tests\Functional\Children;

use App\Domain\Account\AdultRepository;
use App\Domain\Family\Child;
use App\Domain\Shared\Email;
use App\Tests\Functional\ApiTestCase;
use Doctrine\ORM\EntityManagerInterface;

final class ChildrenTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASession(): void
    {
        $child = '/api/children/'.self::UNKNOWN;
        foreach (['GET /api/children', "GET {$child}", "DELETE {$child}", "POST {$child}/deletion/cancel", "DELETE {$child}/guardians/me"] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(401, $route);
        }

        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(401);
        $this->call('PATCH', $child, ['level' => '6e']);
        self::assertResponseStatusCodeSame(401);
    }

    public function testCreateAndListChildren(): void
    {
        $this->newParent('parent@example.org');
        $this->call('GET', '/api/children');
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json());

        $this->call('POST', '/api/children', ['pseudo' => ' Léo ', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $child = $this->json();
        self::assertSame('/api/children/'.$child['id'], $this->client->getResponse()->headers->get('Location'));
        self::assertSame('Léo', $child['pseudo']);
        self::assertSame('p•••@example.org', $child['guardians'][0]['emailHint']);
        self::assertSame($child['createdAt'], $child['guardians'][0]['since']);
        self::assertSame([], $child['classrooms']);
        self::assertNull($child['pendingDeletion']);

        $other = $this->createChild(['pseudo' => 'Zoé', 'avatar' => '🐼']);

        // même seconde de création : l'ordre entre les deux n'est pas garanti
        $this->call('GET', '/api/children');
        self::assertEqualsCanonicalizing([$child['id'], $other], array_column($this->json(), 'id'));
        $this->call('GET', '/api/children/'.$child['id']);
        self::assertResponseIsSuccessful();
        self::assertSame($child, $this->json());
    }

    public function testCreatingAChildNeedsThePrivacyPolicy(): void
    {
        $this->logIn();

        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);

        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);
    }

    public function testOnlyAParentAccountCreatesAChild(): void
    {
        $this->signUp('prof@example.org', 'teacher');
        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);

        // pas encore de rôle : refusé aussi
        $this->logIn('nouveau@example.org');
        $this->call('PATCH', '/api/me', ['privacyAccepted' => true]);
        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);
    }

    public function testAnAdultFollowsAtMostTwentyChildren(): void
    {
        $this->newParent('parent@example.org');
        for ($i = 0; $i < Child::MAX_PER_GUARDIAN; ++$i) {
            $this->call('POST', '/api/children', ['pseudo' => 'Enfant '.$i, 'level' => 'cm2', 'avatar' => '🦊']);
            self::assertResponseStatusCodeSame(201);
        }

        $this->call('POST', '/api/children', ['pseudo' => 'Un de trop', 'level' => 'cm2', 'avatar' => '🦊']);

        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-children', $this->json()['type']);
    }

    public function testAnInvalidChild(): void
    {
        $this->newParent('parent@example.org');

        $this->call('POST', '/api/children', ['pseudo' => ' ', 'level' => 'CM2', 'avatar' => '🍕']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame(['pseudo', 'level', 'avatar'], array_column($this->json()['violations'], 'field'));

        $this->call('POST', '/api/children', ['pseudo' => str_repeat('é', 21), 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(400);

        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊', 'school' => 'Jules Ferry']);
        self::assertResponseStatusCodeSame(400);

        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(400);

        $this->call('POST', '/api/children', ['pseudo' => "Lé\u{202E}o", 'level' => '', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame(['pseudo', 'level'], array_column($this->json()['violations'], 'field'));

        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => "cm2\n", 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(400);
    }

    public function testTheBodyMustBeJson(): void
    {
        $this->newParent('parent@example.org');
        $id = $this->createChild();

        $this->call('POST', '/api/children', 'pseudo=Léo', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
        $this->call('PATCH', '/api/children/'.$id, 'level=6e', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testUpdateAChild(): void
    {
        $this->newParent('parent@example.org');
        $id = $this->createChild();

        $this->call('PATCH', '/api/children/'.$id, ['level' => '6e']);
        self::assertResponseIsSuccessful();
        self::assertSame(['Léo', '6e', '🦊'], [$this->json()['pseudo'], $this->json()['level'], $this->json()['avatar']]);

        $this->call('PATCH', '/api/children/'.$id, []);
        self::assertResponseStatusCodeSame(400);
        $this->call('PATCH', '/api/children/'.$id, ['avatar' => '🍕']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('avatar', $this->json()['violations'][0]['field']);
        $this->call('PATCH', '/api/children/'.$id, ['pseudo' => null, 'level' => '5e']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('pseudo', $this->json()['violations'][0]['field']);
        $this->call('PATCH', '/api/children/'.$id, ['level' => '']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('level', $this->json()['violations'][0]['field']);
    }

    public function testAChildOfAnotherAdultIsInvisible(): void
    {
        $this->newParent('parent@example.org');
        $id = $this->createChild();
        $this->newParent('autre@example.org');

        $child = '/api/children/'.$id;
        foreach (["GET {$child}", "DELETE {$child}", "POST {$child}/deletion/cancel", "DELETE {$child}/guardians/me", 'GET /api/children/'.self::UNKNOWN] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(404, $route);
        }
        $this->call('PATCH', $child, ['level' => '6e']);
        self::assertResponseStatusCodeSame(404);

        $this->call('GET', '/api/children');
        self::assertSame([], $this->json());

        // pas un UUID v4 : aucune route
        $this->request('GET', '/api/children/019ac1d2-7e3f-7a10-8b2c-3d4e5f607182');
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheOnlyGuardianDeletesAtOnce(): void
    {
        $this->newParent('parent@example.org');
        $id = $this->createChild();

        $this->call('DELETE', '/api/children/'.$id);
        self::assertResponseStatusCodeSame(204);
        self::assertEmailCount(0);

        $this->call('GET', '/api/children/'.$id);
        self::assertResponseStatusCodeSame(404);
    }

    public function testADeletionWaitsForTheOtherGuardians(): void
    {
        $this->newParent('autre@example.org');
        $this->newParent('parent@example.org');
        $parentId = $this->myId();
        $id = $this->createChild();
        $this->addGuardian($id, 'autre@example.org');

        $this->call('DELETE', '/api/children/'.$id);
        self::assertResponseStatusCodeSame(202);
        $pending = $this->json();
        self::assertSame($parentId, $pending['requestedBy']);
        self::assertEquals(new \DateTimeImmutable($pending['requestedAt'])->modify('+14 days'), new \DateTimeImmutable($pending['deleteAt']));
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');

        $this->call('GET', '/api/children/'.$id);
        self::assertSame($pending, $this->json()['pendingDeletion']);

        $this->logIn('autre@example.org');
        $this->call('POST', '/api/children/'.$id.'/deletion/cancel');
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/children/'.$id);
        self::assertNull($this->json()['pendingDeletion']);
    }

    public function testDeletionRequestsAndOppositionsAreLimited(): void
    {
        $this->newParent('autre@example.org');
        $this->newParent('parent@example.org');
        $id = $this->createChild();
        $this->addGuardian($id, 'autre@example.org');

        for ($i = 0; $i < 5; ++$i) {
            $this->request(0 === $i % 2 ? 'DELETE' : 'POST', '/api/children/'.$id.(0 === $i % 2 ? '' : '/deletion/cancel'));
            self::assertResponseStatusCodeSame(0 === $i % 2 ? 202 : 204);
        }
        $this->call('POST', '/api/children/'.$id.'/deletion/cancel');
        self::assertResponseStatusCodeSame(429);
        $this->call('DELETE', '/api/children/'.$id);
        self::assertResponseStatusCodeSame(429);
        self::assertTrue($this->client->getResponse()->headers->has('Retry-After'));

        // l'autre parent a sa propre limite
        $this->logIn('autre@example.org');
        $this->call('POST', '/api/children/'.$id.'/deletion/cancel');
        self::assertResponseStatusCodeSame(204);
    }

    public function testLeaveAChild(): void
    {
        $this->newParent('autre@example.org');
        $this->newParent('parent@example.org');
        $id = $this->createChild();

        $this->call('DELETE', '/api/children/'.$id.'/guardians/me');
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/last-guardian', $this->json()['type']);

        $this->addGuardian($id, 'autre@example.org');
        $this->call('DELETE', '/api/children/'.$id.'/guardians/me');
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/children/'.$id);
        self::assertResponseStatusCodeSame(404);

        $this->logIn('autre@example.org');
        $this->call('GET', '/api/children/'.$id);
        self::assertSame(['a•••@example.org'], array_column($this->json()['guardians'], 'emailHint'));
    }

    public function testTheAccountExportAndDeletionIncludeTheChildren(): void
    {
        $this->newParent('autre@example.org');
        $this->newParent('parent@example.org');
        $alone = $this->createChild();
        $shared = $this->createChild(['pseudo' => 'Zoé']);
        $this->addGuardian($shared, 'autre@example.org');

        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        // l'autre parent n'y figure que par son adresse masquée
        self::assertStringNotContainsString('autre@example.org', (string) $this->client->getResponse()->getContent());
        $children = $this->json()['children'];
        self::assertEqualsCanonicalizing([$alone, $shared], array_map(static fn (array $child): string => $child['child']['id'], $children));
        self::assertSame([null, null], array_column($children, 'save'));
        self::assertSame([[], []], array_column($children, 'events'));

        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();
        self::assertSame(['deletedChildren' => [$alone], 'keptChildren' => [$shared]], $this->json());
    }

    /**
     * Un adulte connecté qui a accepté la politique de confidentialité.
     */
    private function newParent(string $email): void
    {
        $this->signUp($email);
    }

    /**
     * @param array<string, string> $fields
     */
    private function createChild(array $fields = []): string
    {
        $this->call('POST', '/api/children', $fields + ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }

    private function myId(): string
    {
        $this->call('GET', '/api/me');
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }

    /**
     * Un 2e parent, comme le fera l'invitation (étape 7).
     */
    private function addGuardian(string $childId, string $email): void
    {
        $entityManager = self::getContainer()->get(EntityManagerInterface::class);
        self::assertInstanceOf(EntityManagerInterface::class, $entityManager);
        $adults = self::getContainer()->get(AdultRepository::class);
        self::assertInstanceOf(AdultRepository::class, $adults);

        $child = $entityManager->find(Child::class, $childId) ?? self::fail('No child.');
        $child->addGuardian($adults->findByEmail(Email::fromString($email)) ?? self::fail('No adult.'));
        $entityManager->flush();
    }
}
