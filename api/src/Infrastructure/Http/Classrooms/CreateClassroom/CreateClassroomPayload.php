<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\CreateClassroom;

use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\Subject;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Le nom et les matières, obligatoires tous les deux : `subjects` vaut null pour toutes les matières, mais il ne
 * manque pas (JsonPayload refuse un champ absent, même quand il peut valoir null).
 */
final readonly class CreateClassroomPayload
{
    /**
     * @param list<string>|null $subjects
     */
    public function __construct(
        #[ValueObject(ClassroomName::class)]
        public string $name,
        #[Assert\Count(min: 1, max: 11, minMessage: 'Choisissez au moins une matière, ou toutes (null).')]
        #[Assert\Unique(message: 'Une matière est en double.')]
        #[Assert\All([new Assert\Type('string'), new ValueObject(Subject::class)])]
        public ?array $subjects,
    ) {
    }
}
