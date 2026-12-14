<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom;

use App\Application\Bus\Output;
use App\Domain\Classroom\ClassroomChild;

/**
 * Un élève de la classe, tel que le voit l'enseignant (ou la liste d'un poste de classe) : le nom choisi par son
 * parent, jamais son pseudo ; s'il a un code, son type (clavier), et s'il est bloqué sur les postes de la classe.
 */
final readonly class ClassroomMemberOutput implements Output
{
    public function __construct(
        public string $childId,
        public string $displayName,
        public string $level,
        public \DateTimeImmutable $joinedAt,
        public bool $hasPin,
        public string $pinKind,
        public bool $blocked,
    ) {
    }

    /**
     * Les élèves triés par nom, accents compris.
     *
     * @param list<ClassroomChild> $members
     *
     * @return list<self>
     */
    public static function byName(array $members): array
    {
        $outputs = array_map(self::of(...), $members);
        $collator = new \Collator('fr_FR');
        usort($outputs, static fn (self $a, self $b): int => (int) $collator->compare($a->displayName, $b->displayName));

        return $outputs;
    }

    public static function of(ClassroomChild $member): self
    {
        return new self(
            $member->child()->id()->value,
            $member->displayName()->value,
            $member->child()->level()->value,
            $member->joinedAt(),
            $member->child()->hasPin(),
            $member->child()->pinKind()->value,
            $member->isBlocked(),
        );
    }
}
