<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\SetCourseRecipients;

/**
 * La forme de la requête ; le corps entier est vérifié ensuite contre le schéma CourseRecipients (ContractSchema).
 */
final readonly class SetCourseRecipientsPayload
{
    /**
     * @param array<mixed> $childIds
     * @param array<mixed> $classroomIds
     */
    public function __construct(
        public array $childIds,
        public array $classroomIds,
    ) {
    }
}
