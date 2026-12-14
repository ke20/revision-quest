<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom;

use App\Application\Bus\Output;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\Subject;

/**
 * Une classe, pour son enseignant.
 */
final readonly class ClassroomOutput implements Output
{
    /**
     * @param list<string>|null $subjects null : toutes les matières
     */
    public function __construct(
        public string $id,
        public string $name,
        public ?array $subjects,
        public string $joinCode,
        public \DateTimeImmutable $createdAt,
        public int $childCount,
    ) {
    }

    public static function of(Classroom $classroom): self
    {
        return new self(
            $classroom->id()->value,
            $classroom->name()->value,
            self::subjects($classroom),
            $classroom->joinCode()->value,
            $classroom->createdAt(),
            $classroom->childCount(),
        );
    }

    /**
     * @return list<string>|null
     */
    public static function subjects(Classroom $classroom): ?array
    {
        $subjects = $classroom->subjects();

        return null === $subjects ? null : array_map(static fn (Subject $subject): string => $subject->value, $subjects);
    }
}
