<?php

declare(strict_types=1);

namespace App\Application\Query\Family;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Domain\Classroom\ClassroomChild;

/**
 * Une classe où l'enfant est rattaché, pour ses parents : l'enseignant y est montré par son adresse masquée.
 */
final readonly class ChildClassroomOutput implements Output
{
    /**
     * @param list<string>|null $subjects null : toutes les matières
     */
    public function __construct(
        public string $classroomId,
        public string $name,
        public ?array $subjects,
        public string $teacherHint,
        public string $displayName,
        public \DateTimeImmutable $joinedAt,
        public bool $blocked,
    ) {
    }

    public static function of(ClassroomChild $member): self
    {
        $classroom = $member->classroom();

        return new self(
            $classroom->id()->value,
            $classroom->name()->value,
            ClassroomOutput::subjects($classroom),
            $classroom->teacher()->email()->hint(),
            $member->displayName()->value,
            $member->joinedAt(),
            $member->isBlocked(),
        );
    }
}
