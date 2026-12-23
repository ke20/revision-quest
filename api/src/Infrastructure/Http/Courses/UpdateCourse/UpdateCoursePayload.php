<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\UpdateCourse;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La forme de la requête ; le corps entier est vérifié ensuite contre le schéma CourseUpdate (ContractSchema), sur le
 * JSON reçu décodé en objets.
 */
final readonly class UpdateCoursePayload
{
    /**
     * @param array<mixed> $content
     */
    public function __construct(
        #[Assert\Positive]
        public int $baseVersion,
        public array $content,
    ) {
    }
}
