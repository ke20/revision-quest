<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassroomPosts;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;

/**
 * @implements QueryInput<ClassroomPostsOutput>
 */
final readonly class ListClassroomPostsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
    ) {
    }
}
