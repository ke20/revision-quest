<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\CreateClassroom;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\Subject;

/**
 * @implements CommandInput<CreateClassroomOutput>
 */
final readonly class CreateClassroomInput implements CommandInput, ExclusiveInput
{
    /**
     * @param list<Subject>|null $subjects null : toutes les matières
     */
    public function __construct(
        public AdultId $adultId,
        public ClassroomName $name,
        public ?array $subjects,
    ) {
    }

    /**
     * Le verrou de l'adulte (AdultLock) : deux créations en même temps ne dépassent pas le plafond de classes, et le
     * rôle ne change pas pendant la création.
     */
    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
