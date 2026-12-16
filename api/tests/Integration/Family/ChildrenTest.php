<?php

declare(strict_types=1);

namespace App\Tests\Integration\Family;

use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Family\CancelChildDeletion\CancelChildDeletionInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\DeleteExpiredChild\DeleteExpiredChildInput;
use App\Application\Command\Family\LeaveChild\LeaveChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Command\Family\UpdateChild\UpdateChildInput;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Application\Query\Family\ListChildren\ListChildrenInput;
use App\Application\Query\Family\ListDueChildDeletions\ListDueChildDeletionsInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Exception\LastGuardianException;
use App\Domain\Family\Exception\TooManyChildrenException;
use App\Domain\Family\Guardian;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Tests\Integration\IntegrationTestCase;
use Doctrine\ORM\PersistentCollection;

/**
 * Les cas d'usage des enfants par le vrai bus de commandes, avec Doctrine et PostgreSQL. Chaque test est annulé à la
 * fin (dama/doctrine-test-bundle).
 */
final class ChildrenTest extends IntegrationTestCase
{
    public function testCreateAChild(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');

        $childId = $this->createChild($parent);

        $child = $this->reload($childId);
        self::assertSame('Léo', $child->pseudo()->value);
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $child->createdAt());
        self::assertEquals($child->createdAt(), $child->updatedAt());
        self::assertTrue($child->isOnlyGuardian($parent));
        self::assertEquals($child->createdAt(), $child->guardians()[0]->createdAt());
    }

    public function testAnAdultFollowsAtMostTwentyChildren(): void
    {
        $parent = $this->adult('parent@example.org');
        for ($i = 0; $i < Child::MAX_PER_GUARDIAN; ++$i) {
            $this->createChild($parent);
        }

        $this->expectException(TooManyChildrenException::class);
        $this->createChild($parent);
    }

    public function testAChangeMovesUpdatedAtForward(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        self::mockTime('2026-12-02 08:30:00');
        $this->commandBus()->dispatch(new UpdateChildInput($parent, $childId, avatar: Avatar::fromString('🐼')));

        $child = $this->reload($childId);
        self::assertSame('🐼', $child->avatar()->value);
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $child->createdAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-02 08:30:00'), $child->updatedAt());
    }

    public function testAChangeToTheSameValuesKeepsUpdatedAt(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        self::mockTime('2026-12-02 08:30:00');
        $this->commandBus()->dispatch(new UpdateChildInput($parent, $childId, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')));

        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $this->reload($childId)->updatedAt());
    }

    public function testANewGuardianMovesUpdatedAtForward(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        self::mockTime('2026-12-02 08:30:00');
        $this->addGuardian($childId, $this->adult('autre@example.org'));

        self::assertEquals(new \DateTimeImmutable('2026-12-02 08:30:00'), $this->reload($childId)->updatedAt());
    }

    public function testTheChildrenComeWithTheirGuardiansAndTheirAccounts(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        self::mockTime('2026-12-02 10:00:00');
        $this->addGuardian($childId, $this->adult('autre@example.org'));
        $this->entityManager()->clear();

        $children = $this->service(ChildRepository::class)->findByGuardian($parent);

        // chargés par la même requête : pas une requête de plus par enfant, puis par parent
        $guardians = new \ReflectionProperty(Child::class, 'guardians')->getValue($children[0]);
        self::assertInstanceOf(PersistentCollection::class, $guardians);
        self::assertTrue($guardians->isInitialized());
        self::assertCount(2, $guardians);
        foreach ($children[0]->guardians() as $guardian) {
            self::assertFalse($this->entityManager()->getUnitOfWork()->isUninitializedObject($guardian->adult()));
        }
        self::assertSame(['parent@example.org', 'autre@example.org'], array_map(static fn (Guardian $guardian): string => $guardian->adult()->email()->value, $children[0]->guardians()));
    }

    public function testAGuardianLeavesButNotTheLastOne(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $childId = $this->createChild($parent);
        $this->addGuardian($childId, $other);

        $this->commandBus()->dispatch(new LeaveChildInput($other, $childId));

        self::assertTrue($this->reload($childId)->isOnlyGuardian($parent));
        $this->expectException(LastGuardianException::class);
        $this->commandBus()->dispatch(new LeaveChildInput($parent, $childId));
    }

    public function testLeavingDropsMyDeletionRequestAndWarnsTheOthers(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $childId = $this->createChild($parent);
        $this->addGuardian($childId, $other);
        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $childId));

        $this->commandBus()->dispatch(new LeaveChildInput($parent, $childId));

        self::assertNull($this->reload($childId)->pendingDeletion());
        self::assertEmailCount(2);
        $email = self::getMailerMessage(1);
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');
        self::assertEmailTextBodyContains($email, 'est annulée');
    }

    public function testAnyGuardianCancelsADeletionRequestAndTheOthersAreWarned(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $childId = $this->createChild($parent);
        $this->addGuardian($childId, $other);
        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $childId));

        $this->commandBus()->dispatch(new CancelChildDeletionInput($other, $childId));

        self::assertNull($this->reload($childId)->pendingDeletion());
        self::assertEmailCount(2);
        $email = self::getMailerMessage(1);
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'Léo');
        self::assertEmailTextBodyContains($email, 'est annulée');

        // sans demande en cours : rien ne change, aucun e-mail
        $this->commandBus()->dispatch(new CancelChildDeletionInput($other, $childId));
        self::assertEmailCount(2);
    }

    public function testGetAndListOnlyTheChildrenOfTheAdult(): void
    {
        $parent = $this->adult('parent@example.org');
        $stranger = $this->adult('autre@example.org');
        $childId = $this->createChild($parent);
        $this->createChild($stranger);

        $child = $this->queryBus()->ask(new GetChildInput($parent, $childId));
        self::assertSame([$childId->value, 'Léo', 'p•••@example.org'], [$child->id, $child->pseudo, $child->guardians[0]->emailHint]);
        self::assertSame([$childId->value], array_map(static fn (ChildOutput $child): string => $child->id, $this->queryBus()->ask(new ListChildrenInput($parent))->children));

        $this->expectException(ChildNotFoundException::class);
        $this->queryBus()->ask(new GetChildInput($stranger, $childId));
    }

    public function testTheOtherGuardiansAreWarnedOfADeletionRequest(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $childId = $this->createChild($parent);
        $this->addGuardian($childId, $other);

        self::mockTime('2026-12-01 10:00:00');
        $output = $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $childId));

        self::assertEquals(new \DateTimeImmutable('2026-12-15 10:00:00'), $output->pendingDeletion?->deleteAt);
        self::assertEquals(new \DateTimeImmutable('2026-12-15 10:00:00'), $this->reload($childId)->pendingDeletion()?->deleteAt());
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');
        self::assertEmailTextBodyContains($email, 'Léo');
        self::assertEmailTextBodyContains($email, '15/12/2026 à 11 h 00');

        // une 2e demande garde la première, sans nouvel e-mail
        self::mockTime('2026-12-02 10:00:00');
        $again = $this->commandBus()->dispatch(new RequestChildDeletionInput($other, $childId));
        self::assertEquals(new \DateTimeImmutable('2026-12-15 10:00:00'), $again->pendingDeletion?->deleteAt);
        self::assertEmailCount(1);
    }

    public function testExpiredDeletionsAreCarriedOut(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $expired = $this->createChild($parent);
        $pending = $this->createChild($parent);
        $kept = $this->createChild($parent);
        foreach ([$expired, $pending, $kept] as $childId) {
            $this->addGuardian($childId, $other);
        }

        self::mockTime('2026-12-01 10:00:00');
        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $expired));
        self::mockTime('2026-12-10 10:00:00');
        $this->commandBus()->dispatch(new RequestChildDeletionInput($other, $pending));

        self::mockTime('2026-12-15 10:00:00');
        $due = $this->queryBus()->ask(new ListDueChildDeletionsInput())->childIds;
        self::assertSame([$expired->value], $due);
        self::assertTrue($this->commandBus()->dispatch(new DeleteExpiredChildInput($expired))->deleted);
        // demande pas encore échue : l'enfant reste, même si la tâche le reçoit
        self::assertFalse($this->commandBus()->dispatch(new DeleteExpiredChildInput($pending))->deleted);

        // les deux demandes, puis le profil supprimé : seul l'autre parent que l'auteur de la demande est prévenu
        self::assertEmailCount(3);
        $email = self::getMailerMessage(2);
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');
        self::assertEmailTextBodyContains($email, 'a été supprimé');
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Child::class, $expired->value));
        self::assertNotNull($this->entityManager()->find(Child::class, $pending->value));
        self::assertNotNull($this->entityManager()->find(Child::class, $kept->value));
    }

    public function testDeletingAnAccountDeletesItsOnlyChildrenAndKeepsTheShared(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $alone = $this->createChild($parent);
        $shared = $this->createChild($parent);
        $this->addGuardian($shared, $other);
        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $shared));

        $output = $this->commandBus()->dispatch(new DeleteAccountInput($parent));

        self::assertSame([$alone->value], $output->deletedChildren);
        self::assertSame([$shared->value], $output->keptChildren);
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Adult::class, $parent->value));
        self::assertNull($this->entityManager()->find(Child::class, $alone->value));
        self::assertTrue($this->reload($shared)->isOnlyGuardian($other));
        // sa demande sur l'enfant gardé tombe avec lui : l'autre parent en est prévenu
        self::assertNull($this->reload($shared)->pendingDeletion());
        self::assertEmailCount(2);
        $email = self::getMailerMessage(1);
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');
        self::assertEmailTextBodyContains($email, 'est annulée');
    }

    private function createChild(AdultId $parent): ChildId
    {
        return $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
    }

    /**
     * Un 2e parent, comme le fera l'invitation (étape 7).
     */
    private function addGuardian(ChildId $childId, AdultId $adultId): void
    {
        $child = $this->entityManager()->find(Child::class, $childId->value) ?? self::fail('No child.');
        $child->addGuardian($this->entityManager()->find(Adult::class, $adultId->value) ?? self::fail('No adult.'));
        $this->entityManager()->flush();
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
