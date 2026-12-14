<?php

declare(strict_types=1);

namespace App\Tests\Integration\Family;

use App\Application\Command\Family\AcceptInvitation\AcceptInvitationInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\DeleteInvitation\DeleteInvitationInput;
use App\Application\Command\Family\InviteGuardian\InviteGuardianInput;
use App\Application\Command\Family\LeaveChild\LeaveChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Query\Family\ListChildInvitations\InvitationOutput;
use App\Application\Query\Family\ListChildInvitations\ListChildInvitationsInput;
use App\Application\Query\Family\ListReceivedInvitations\ListReceivedInvitationsInput;
use App\Application\Query\Family\ListReceivedInvitations\ReceivedInvitationOutput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\AlreadyGuardianException;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Exception\InvitationNotFoundException;
use App\Domain\Family\Exception\TooManyChildrenException;
use App\Domain\Family\Exception\TooManyGuardiansException;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;

final class InvitationsTest extends IntegrationTestCase
{
    public function testAnInvitationIsSentByEmailAndListedWithTheChild(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        $id = $this->invite($parent, $childId, 'Mamie@Example.org');

        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'mamie@example.org');
        self::assertEmailTextBodyContains($email, 'Léo');
        self::assertEmailTextBodyContains($email, 'p•••@example.org');
        self::assertEmailTextBodyContains($email, '08/12/2026 à 11 h 00 (heure de Paris)');
        $pending = $this->queryBus()->ask(new ListChildInvitationsInput($parent, $childId))->invitations;
        self::assertSame([[$id->value, 'm•••@example.org', $parent->value]], array_map(static fn (InvitationOutput $invitation): array => [$invitation->id, $invitation->emailHint, $invitation->invitedBy], $pending));
        self::assertEquals(new \DateTimeImmutable('2026-12-08 10:00:00'), $pending[0]->expiresAt);

        $this->expectException(ChildNotFoundException::class);
        $this->queryBus()->ask(new ListChildInvitationsInput($this->adult('autre@example.org'), $childId));
    }

    public function testInvitingTheSameAddressAgainRenewsTheInvitation(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $first = $this->invite($parent, $childId, 'mamie@example.org');

        self::mockTime('2026-12-05 10:00:00');
        $again = $this->invite($parent, $childId, 'mamie@example.org');

        self::assertEquals($first, $again);
        self::assertEmailCount(2);
        $pending = $this->queryBus()->ask(new ListChildInvitationsInput($parent, $childId))->invitations;
        self::assertCount(1, $pending);
        self::assertEquals(new \DateTimeImmutable('2026-12-12 10:00:00'), $pending[0]->expiresAt);
    }

    public function testAGuardianCannotBeInvited(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        $this->expectException(AlreadyGuardianException::class);
        $this->invite($parent, $childId, 'PARENT@example.org');
    }

    public function testAtMostFourGuardiansWithThePendingInvitations(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        foreach (['a', 'b', 'c'] as $who) {
            $this->invite($parent, $childId, $who.'@example.org');
        }
        // une adresse déjà invitée reste possible : rien ne s'ajoute
        $this->invite($parent, $childId, 'a@example.org');

        $this->expectException(TooManyGuardiansException::class);
        $this->invite($parent, $childId, 'd@example.org');
    }

    public function testRenewingAnExpiredInvitationCountsAgainstTheCap(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $this->invite($parent, $childId, 'mamie@example.org');
        self::mockTime('2026-12-08 10:00:00');
        foreach (['a', 'b', 'c'] as $who) {
            $this->invite($parent, $childId, $who.'@example.org');
        }

        $this->expectException(TooManyGuardiansException::class);
        $this->invite($parent, $childId, 'mamie@example.org');
    }

    public function testTheInvitedAdultAcceptsAndTheOtherGuardiansAreWarned(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $id = $this->invite($parent, $childId, 'mamie@example.org');
        $mamie = $this->adult('mamie@example.org');

        $received = $this->queryBus()->ask(new ListReceivedInvitationsInput($mamie))->invitations;
        self::assertSame([[$id->value, $childId->value, 'Léo', '🦊', 'p•••@example.org']], array_map(static fn (ReceivedInvitationOutput $invitation): array => [$invitation->id, $invitation->childId, $invitation->pseudo, $invitation->avatar, $invitation->invitedByHint], $received));

        $output = $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $id));

        self::assertEquals($childId, $output->childId);
        self::assertTrue($this->reload($childId)->isGuardian($mamie));
        self::assertNull($this->entityManager()->find(Invitation::class, $id->value));
        self::assertSame([], $this->queryBus()->ask(new ListReceivedInvitationsInput($mamie))->invitations);
        self::assertEmailCount(2);
        $email = self::getMailerMessage(1);
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'm•••@example.org');

        // à usage unique
        $this->expectException(InvitationNotFoundException::class);
        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $id));
    }

    public function testOnlyTheInvitedAddressAccepts(): void
    {
        $parent = $this->adult('parent@example.org');
        $id = $this->invite($parent, $this->createChild($parent), 'mamie@example.org');

        $this->expectException(InvitationNotFoundException::class);
        $this->commandBus()->dispatch(new AcceptInvitationInput($this->adult('autre@example.org'), $id));
    }

    public function testAnExpiredInvitationIsGone(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $id = $this->invite($parent, $childId, 'mamie@example.org');
        $mamie = $this->adult('mamie@example.org');

        self::mockTime('2026-12-08 10:00:00');
        self::assertSame([], $this->queryBus()->ask(new ListChildInvitationsInput($parent, $childId))->invitations);
        self::assertSame([], $this->queryBus()->ask(new ListReceivedInvitationsInput($mamie))->invitations);
        $this->expectException(InvitationNotFoundException::class);
        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $id));
    }

    public function testAcceptingWhenAlreadyAGuardianOnlyRemovesTheInvitation(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $first = $this->invite($parent, $childId, 'mamie@example.org');
        $mamie = $this->adult('mamie@example.org');
        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $first));
        // une autre invitation restée en attente (envoyée par un autre parent, par exemple) : déjà parent
        $child = $this->reload($childId);
        $this->entityManager()->persist(Invitation::send($child, Email::fromString('mamie@example.org'), $child->guardians()[0]->adult()));
        $this->entityManager()->flush();
        $second = $this->queryBus()->ask(new ListReceivedInvitationsInput($mamie))->invitations[0]->id;

        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, InvitationId::fromString($second)));

        self::assertCount(2, $this->reload($childId)->guardians());
        self::assertSame([], $this->queryBus()->ask(new ListReceivedInvitationsInput($mamie))->invitations);
    }

    public function testAnAdultWithTwentyChildrenCannotAccept(): void
    {
        $parent = $this->adult('parent@example.org');
        $id = $this->invite($parent, $this->createChild($parent), 'mamie@example.org');
        $mamie = $this->adult('mamie@example.org');
        for ($i = 0; $i < Child::MAX_PER_GUARDIAN; ++$i) {
            $this->createChild($mamie);
        }

        $this->expectException(TooManyChildrenException::class);
        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $id));
    }

    public function testAChildWithFourGuardiansCannotTakeAnother(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $late = $this->invite($parent, $childId, 'd@example.org');
        // trois parents de plus, arrivés autrement pendant que l'invitation attendait
        foreach (['a', 'b', 'c'] as $who) {
            $this->reload($childId)->addGuardian($this->entityManager()->find(Adult::class, $this->adult($who.'@example.org')->value) ?? self::fail('No adult.'));
            $this->entityManager()->flush();
        }

        $this->expectException(TooManyGuardiansException::class);
        $this->commandBus()->dispatch(new AcceptInvitationInput($this->adult('d@example.org'), $late));
    }

    public function testTheInvitedAdultRefusesOrAGuardianCancels(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $refused = $this->invite($parent, $childId, 'mamie@example.org');
        $cancelled = $this->invite($parent, $childId, 'papi@example.org');

        $this->commandBus()->dispatch(new DeleteInvitationInput($this->adult('mamie@example.org'), $refused));
        $this->commandBus()->dispatch(new DeleteInvitationInput($parent, $cancelled));

        self::assertSame([], $this->queryBus()->ask(new ListChildInvitationsInput($parent, $childId))->invitations);
        self::assertEmailCount(2);
    }

    public function testAStrangerCannotRemoveAnInvitation(): void
    {
        $parent = $this->adult('parent@example.org');
        $id = $this->invite($parent, $this->createChild($parent), 'mamie@example.org');

        $this->expectException(InvitationNotFoundException::class);
        $this->commandBus()->dispatch(new DeleteInvitationInput($this->adult('autre@example.org'), $id));
    }

    public function testTheInvitationsGoWithTheChild(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $id = $this->invite($parent, $childId, 'mamie@example.org');

        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $childId));

        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Invitation::class, $id->value));
    }

    public function testAGuardianWhoLeavesTakesTheirInvitationsAlong(): void
    {
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $mamie = $this->adult('mamie@example.org');
        $this->commandBus()->dispatch(new AcceptInvitationInput($mamie, $this->invite($parent, $childId, 'mamie@example.org')));
        $this->invite($mamie, $childId, 'papi@example.org');
        $kept = $this->invite($parent, $childId, 'tata@example.org');

        $this->commandBus()->dispatch(new LeaveChildInput($mamie, $childId));

        $this->entityManager()->clear();
        $pending = $this->queryBus()->ask(new ListChildInvitationsInput($parent, $childId))->invitations;
        self::assertSame([$kept->value], array_map(static fn (InvitationOutput $invitation): string => $invitation->id, $pending));
    }

    private function createChild(AdultId $parent): ChildId
    {
        return $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
    }

    private function invite(AdultId $parent, ChildId $childId, string $email): InvitationId
    {
        return $this->commandBus()->dispatch(new InviteGuardianInput($parent, $childId, Email::fromString($email)))->invitationId;
    }

    /**
     * Relit l'enfant en base, pas dans la mémoire de Doctrine.
     */
    private function reload(ChildId $childId): Child
    {
        $this->entityManager()->clear();

        return $this->entityManager()->find(Child::class, $childId->value) ?? self::fail('No child '.$childId);
    }
}
