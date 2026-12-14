<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroom;

use App\Application\Bus\Output;
use App\Domain\Classroom\ClassroomChild;

/**
 * Un élève de la classe, tel que le voit l'enseignant : le nom choisi par son parent, jamais son pseudo.
 */
final readonly class ClassroomMemberOutput implements Output
{
    public function __construct(
        public string $childId,
        public string $displayName,
        public string $level,
        public \DateTimeImmutable $joinedAt,
    ) {
    }

    public static function of(ClassroomChild $member): self
    {
        return new self(
            $member->child()->id()->value,
            $member->displayName()->value,
            $member->child()->level()->value,
            $member->joinedAt(),
        );
    }
}
