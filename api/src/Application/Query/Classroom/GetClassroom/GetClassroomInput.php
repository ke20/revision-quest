<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroom;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;

/**
 * @implements QueryInput<ClassroomDetailOutput>
 */
final readonly class GetClassroomInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
    ) {
    }
}
