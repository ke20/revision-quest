<?php

declare(strict_types=1);

namespace App\Tests\Integration\Account;

use App\Application\Bus\CommandBus;
use App\Application\Command\Account\DeleteInactiveAccount\DeleteInactiveAccountInput;
use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Application\Command\Account\WarnInactiveAccount\WarnInactiveAccountInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Query\Account\ListInactiveAccounts\InactiveAccountsOutput;
use App\Application\Query\Account\ListInactiveAccounts\ListInactiveAccountsInput;
use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;
use Symfony\Component\Mime\Email as Message;

/**
 * Un compte sans connexion pendant 2 ans : deux avertissements (30 jours puis 7 jours avant), puis la suppression.
 */
final class InactiveAccountsTest extends IntegrationTestCase
{
    public function testAnInactiveAccountIsWarnedTwiceThenDeleted(): void
    {
        self::mockTime('2024-03-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $childId = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;

        self::mockTime('2026-01-29 10:00:00');
        self::assertEquals(new InactiveAccountsOutput([], []), $this->inactive());

        self::mockTime('2026-01-30 10:00:00');
        self::assertEquals(new InactiveAccountsOutput([$parent->value], []), $this->inactive());
        self::assertTrue($this->commandBus()->dispatch(new WarnInactiveAccountInput($parent))->warned);
        // déjà averti : rien de plus cette nuit
        self::assertFalse($this->commandBus()->dispatch(new WarnInactiveAccountInput($parent))->warned);
        self::assertEmailCount(1);
        $this->assertWarning(0, 'Votre compte Révision Quest sera supprimé le 01/03/2026');

        self::mockTime('2026-02-22 10:00:00');
        self::assertEquals(new InactiveAccountsOutput([$parent->value], []), $this->inactive());
        $this->commandBus()->dispatch(new WarnInactiveAccountInput($parent));
        $this->assertWarning(1, 'Dernier rappel : votre compte Révision Quest sera supprimé le 01/03/2026');

        self::mockTime('2026-03-01 10:00:00');
        self::assertEquals(new InactiveAccountsOutput([], [$parent->value]), $this->inactive());
        self::assertTrue($this->commandBus()->dispatch(new DeleteInactiveAccountInput($parent))->deleted);
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Adult::class, $parent->value));
        self::assertNull($this->entityManager()->find(Child::class, $childId->value));
    }

    public function testALoginKeepsTheAccount(): void
    {
        self::mockTime('2024-03-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        self::mockTime('2026-02-22 10:00:00');
        $this->commandBus()->dispatch(new WarnInactiveAccountInput($parent));
        $this->commandBus()->dispatch(new WarnInactiveAccountInput($parent));

        $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));

        self::mockTime('2026-03-01 10:00:00');
        self::assertEquals(new InactiveAccountsOutput([], []), $this->inactive());
        self::assertFalse($this->commandBus()->dispatch(new DeleteInactiveAccountInput($parent))->deleted);
        self::assertNotNull($this->entityManager()->find(Adult::class, $parent->value));
    }

    public function testALoginBeforeTheWarningIsSentStopsIt(): void
    {
        self::mockTime('2024-03-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        self::mockTime('2026-02-01 10:00:00');
        // l'avertissement attend dans la file (bus sans worker), puis l'adulte se connecte
        $this->service(CommandBus::class)->dispatch(new WarnInactiveAccountInput($parent));

        $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));

        self::assertEmailCount(0);
    }

    public function testALoginWrittenAfterAConcurrentWarningClearsIt(): void
    {
        self::mockTime('2024-03-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        self::mockTime('2026-02-01 10:00:00');
        // la connexion a lu l'adulte (aucun avertissement) ; l'avertissement est validé par un autre processus
        $this->entityManager()->find(Adult::class, $parent->value);
        $connection = $this->entityManager()->getConnection();
        $connection->executeStatement('UPDATE adult SET deletion_warnings = 1, deletion_warned_at = NOW() WHERE id = ?', [$parent->value]);

        $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));

        // relu sous verrou, le compte repart de zéro
        self::assertSame(0, (int) $connection->fetchOne('SELECT deletion_warnings FROM adult WHERE id = ?', [$parent->value]));
    }

    public function testATeacherIsToldItsClassroomsGoToo(): void
    {
        self::mockTime('2024-03-01 10:00:00');
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        self::mockTime('2026-02-01 10:00:00');

        $this->commandBus()->dispatch(new WarnInactiveAccountInput($teacher));

        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailTextBodyContains($email, 'avec vos classes');
    }

    private function inactive(): InactiveAccountsOutput
    {
        return $this->queryBus()->ask(new ListInactiveAccountsInput());
    }

    private function assertWarning(int $index, string $subject): void
    {
        $email = self::getMailerMessage($index);
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertSame($subject, $email->getSubject());
        self::assertEmailTextBodyContains($email, 'http://localhost/suivi/');
    }
}
