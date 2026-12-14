<?php

declare(strict_types=1);

namespace App\Tests\Functional\Invitations;

use App\Domain\Family\Child;
use App\Tests\Functional\ApiTestCase;

final class InvitationsTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASession(): void
    {
        foreach (['GET /api/children/'.self::UNKNOWN.'/invitations', 'GET /api/me/invitations', 'POST /api/invitations/'.self::UNKNOWN.'/accept', 'DELETE /api/invitations/'.self::UNKNOWN] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(401, $route);
        }
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/invitations', ['email' => 'mamie@example.org']);
        self::assertResponseStatusCodeSame(401);
    }

    public function testInviteListAcceptAndTheOtherGuardianIsWarned(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();

        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => ' Mamie@Example.org ']);
        self::assertResponseStatusCodeSame(201);
        $invitation = $this->json();
        self::assertSame('m•••@example.org', $invitation['emailHint']);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'mamie@example.org');
        self::assertEmailTextBodyContains($email, 'http://localhost/suivi/');

        $this->call('GET', '/api/children/'.$child.'/invitations');
        self::assertResponseIsSuccessful();
        self::assertSame([$invitation], $this->json());

        $this->newParent('mamie@example.org');
        $this->call('GET', '/api/me/invitations');
        self::assertResponseIsSuccessful();
        $received = $this->json();
        self::assertSame([[$invitation['id'], 'Léo', 'p•••@example.org']], array_map(static fn (array $one): array => [$one['id'], $one['child']['pseudo'], $one['invitedByHint']], $received));

        $this->call('POST', '/api/invitations/'.$invitation['id'].'/accept');
        self::assertResponseIsSuccessful();
        self::assertSame(['p•••@example.org', 'm•••@example.org'], array_column($this->json()['guardians'], 'emailHint'));
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');

        $this->call('POST', '/api/invitations/'.$invitation['id'].'/accept');
        self::assertResponseStatusCodeSame(404);
    }

    public function testAnInvalidOrRefusedInvitation(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        $path = '/api/children/'.$child.'/invitations';

        $this->call('POST', $path, ['email' => 'pas-un-email']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('email', $this->json()['violations'][0]['field']);
        $this->call('POST', $path, 'email=mamie@example.org', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('POST', $path, ['email' => 'parent@example.org']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/already-guardian', $this->json()['type']);

        foreach (['a', 'b', 'c'] as $who) {
            $this->call('POST', $path, ['email' => $who.'@example.org']);
            self::assertResponseStatusCodeSame(201);
        }
        $this->call('POST', $path, ['email' => 'd@example.org']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-guardians', $this->json()['type']);
    }

    public function testAChildOfAnotherAdultIsInvisible(): void
    {
        $this->newParent('autre@example.org');
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->newParent('parent@example.org');
        $this->call('GET', '/api/children/'.$child.'/invitations');
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'papi@example.org']);
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', '/api/invitations/'.$invitation);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheInvitedAdultRefuses(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->newParent('mamie@example.org');
        $this->call('DELETE', '/api/invitations/'.$invitation);
        self::assertResponseStatusCodeSame(204);
        self::assertEmailCount(0);
        $this->call('GET', '/api/me/invitations');
        self::assertSame([], $this->json());
    }

    public function testAcceptingNeedsThePrivacyPolicy(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->logIn('mamie@example.org');
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);
    }

    public function testATeacherAccountReceivesButCannotAccept(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'prof@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->signUp('prof@example.org', 'teacher');
        $this->call('GET', '/api/me/invitations');
        self::assertSame([$invitation], array_column($this->json(), 'id'));
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);
    }

    public function testAnAdultWithTwentyChildrenCannotAccept(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->newParent('mamie@example.org');
        for ($i = 0; $i < Child::MAX_PER_GUARDIAN; ++$i) {
            $this->createChild();
        }
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-children', $this->json()['type']);
    }

    public function testInvitationsAreLimitedPerAdult(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();

        // chaque demande compte, refusée ou non : 3 invitations, puis l'enfant est au plafond (409)
        for ($i = 0; $i < 10; ++$i) {
            $this->request('POST', '/api/children/'.$child.'/invitations', ['email' => 'invite'.$i.'@example.org']);
            self::assertResponseStatusCodeSame($i < 3 ? 201 : 409);
        }
        $this->call('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
        self::assertResponseStatusCodeSame(429);
        self::assertTrue($this->client->getResponse()->headers->has('Retry-After'));
    }

    public function testInvitationsToOneAddressAreLimited(): void
    {
        $this->newParent('parent@example.org');
        $child = $this->createChild();
        for ($i = 0; $i < 2; ++$i) {
            $this->request('POST', '/api/children/'.$child.'/invitations', ['email' => 'mamie@example.org']);
            self::assertResponseStatusCodeSame(201);
        }

        // un autre adulte, la même adresse : la limite est celle de l'adresse
        $this->newParent('autre@example.org');
        $other = $this->createChild();
        $this->request('POST', '/api/children/'.$other.'/invitations', ['email' => 'Mamie@Example.org']);
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/children/'.$other.'/invitations', ['email' => 'mamie@example.org']);
        self::assertResponseStatusCodeSame(429);
        $this->call('POST', '/api/children/'.$other.'/invitations', ['email' => 'papi@example.org']);
        self::assertResponseStatusCodeSame(201);
    }

    /**
     * Un adulte connecté qui a accepté la politique de confidentialité.
     */
    private function newParent(string $email): void
    {
        $this->signUp($email);
    }

    private function createChild(): string
    {
        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }
}
