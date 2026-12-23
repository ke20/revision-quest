<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\CreateCourse;

use App\Domain\Classroom\Subject;
use App\Domain\Family\Level;
use App\Infrastructure\Http\ValueObject;

/**
 * La forme de la requête ; le corps entier est vérifié ensuite contre le schéma CourseCreate (ContractSchema), sur le
 * JSON reçu décodé en objets.
 */
final readonly class CreateCoursePayload
{
    /**
     * @param array<mixed> $content
     * @param array<mixed> $recipients
     */
    public function __construct(
        #[ValueObject(Level::class)]
        public string $level,
        #[ValueObject(Subject::class)]
        public string $subject,
        public array $content,
        public array $recipients,
    ) {
    }
}
