<?php

declare(strict_types=1);

namespace App\Tests\Integration\Account;

use App\Application\Command\Account\AcceptPrivacy\AcceptPrivacyInput;
use App\Application\Command\Account\ChooseRole\ChooseRoleInput;
use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Exception\RoleLockedException;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Family\Avatar;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;

final class ChooseRoleTest extends IntegrationTestCase
{
    public function testTheRoleIsChosenAtTheFirstLoginThenChangesFreely(): void
    {
        $adultId = $this->newAccount('prof@example.org');
        self::assertNull($this->role($adultId));

        $this->commandBus()->dispatch(new ChooseRoleInput($adultId, Role::Teacher));
        self::assertSame(Role::Teacher, $this->role($adultId));

        $this->commandBus()->dispatch(new ChooseRoleInput($adultId, Role::Parent));
        self::assertSame(Role::Parent, $this->role($adultId));
    }

    public function testThePrivacyPolicyComesFirst(): void
    {
        $adultId = $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('prof@example.org')))->adultId;

        $this->expectException(PrivacyNotAcceptedException::class);
        $this->commandBus()->dispatch(new ChooseRoleInput($adultId, Role::Teacher));
    }

    public function testAChildFixesTheParentRole(): void
    {
        $parent = $this->adult('parent@example.org');
        $this->createChild($parent);

        // le même rôle ne change rien
        $this->commandBus()->dispatch(new ChooseRoleInput($parent, Role::Parent));
        try {
            $this->commandBus()->dispatch(new ChooseRoleInput($parent, Role::Teacher));
            self::fail('The role is fixed.');
        } catch (RoleLockedException) {
        }
        self::assertSame(Role::Parent, $this->role($parent));
    }

    public function testAClassroomFixesTheTeacherRole(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $this->commandBus()->dispatch(new CreateClassroomInput($teacher, ClassroomName::fromString('5e B'), null));

        try {
            $this->commandBus()->dispatch(new ChooseRoleInput($teacher, Role::Parent));
            self::fail('The role is fixed.');
        } catch (RoleLockedException) {
        }
        self::assertSame(Role::Teacher, $this->role($teacher));
    }

    public function testATeacherCreatesNoChildAndAParentNoClassroom(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        try {
            $this->createChild($teacher);
            self::fail('A teacher creates no child.');
        } catch (WrongRoleException) {
        }

        $this->expectException(WrongRoleException::class);
        $this->commandBus()->dispatch(new CreateClassroomInput($this->adult('parent@example.org'), ClassroomName::fromString('5e B'), null));
    }

    public function testWithoutARoleNothingIsCreated(): void
    {
        $adultId = $this->newAccount('nouveau@example.org');

        $this->expectException(WrongRoleException::class);
        $this->createChild($adultId);
    }

    /**
     * Un compte tout neuf, politique acceptée, sans rôle.
     */
    private function newAccount(string $email): AdultId
    {
        $adultId = $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString($email)))->adultId;
        $this->commandBus()->dispatch(new AcceptPrivacyInput($adultId));

        return $adultId;
    }

    private function createChild(AdultId $parent): void
    {
        $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊')));
    }

    /**
     * Relu en base, pas dans la mémoire de Doctrine.
     */
    private function role(AdultId $adultId): ?Role
    {
        $this->entityManager()->clear();

        return $this->service(AdultRepository::class)->get($adultId)->role();
    }
}
