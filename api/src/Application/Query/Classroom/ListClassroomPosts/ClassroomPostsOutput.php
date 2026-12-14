<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassroomPosts;

use App\Application\Bus\Output;

final readonly class ClassroomPostsOutput implements Output
{
    /**
     * @param list<ClassroomPostOutput> $posts du plus anciennement préparé au plus récent
     */
    public function __construct(
        public array $posts,
    ) {
    }
}
