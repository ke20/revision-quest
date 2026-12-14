<?php

declare(strict_types=1);

namespace App\Application\Query\Family;

use App\Application\Bus\Output;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Family\Child;
use App\Domain\Family\DeletionRequest;

final readonly class ChildOutput implements Output
{
    /**
     * @param list<GuardianOutput> $guardians par date d'arrivée
     * @param list<ChildClassroomOutput> $classrooms par date de rattachement
     */
    public function __construct(
        public string $id,
        public string $pseudo,
        public string $level,
        public string $avatar,
        public bool $hasPin,
        public string $pinKind,
        public \DateTimeImmutable $createdAt,
        public array $guardians,
        public array $classrooms,
        public ?PendingDeletionOutput $pendingDeletion,
    ) {
    }

    /**
     * @param list<ClassroomChild> $memberships des rattachements à des classes (ClassroomRepository::findMemberships()) :
     *                                          seuls ceux de cet enfant sont gardés
     */
    public static function of(Child $child, array $memberships): self
    {
        $classrooms = [];
        foreach ($memberships as $membership) {
            if ($membership->child()->id()->equals($child->id())) {
                $classrooms[] = ChildClassroomOutput::of($membership);
            }
        }

        return new self(
            $child->id()->value,
            $child->pseudo()->value,
            $child->level()->value,
            $child->avatar()->value,
            $child->hasPin(),
            $child->pinKind()->value,
            $child->createdAt(),
            array_map(GuardianOutput::of(...), $child->guardians()),
            $classrooms,
            ($request = $child->pendingDeletion()) instanceof DeletionRequest ? PendingDeletionOutput::of($request) : null,
        );
    }
}
