<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Shared\DomainEvent;

/**
 * Une classe a été supprimée, par son enseignant ou avec son compte : les parents de ses élèves en sont prévenus (sauf
 * l'enseignant s'il en est un). La classe n'existe plus : l'événement porte ce qu'il faut pour l'e-mail.
 */
final readonly class ClassroomDeleted implements DomainEvent
{
    /**
     * @param list<string> $childIds les élèves de la classe
     */
    public function __construct(
        public array $childIds,
        public string $teacherId,
        public string $classroomName,
        public string $teacherHint,
    ) {
    }

    /**
     * La classe sur le point d'être supprimée.
     */
    public static function of(Classroom $classroom): self
    {
        return new self(
            array_map(static fn (ClassroomChild $member): string => $member->child()->id()->value, $classroom->children()),
            $classroom->teacher()->id()->value,
            $classroom->name()->value,
            $classroom->teacher()->email()->hint(),
        );
    }
}
