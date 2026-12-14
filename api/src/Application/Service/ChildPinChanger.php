<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Port\PinHasher;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildPin;
use App\Domain\Family\Exception\InvalidPinException;
use App\Domain\Family\PinKind;

/**
 * Un nouveau code pour un enfant, du type de son niveau (choisi avec un parent ou son enseignant) : il remplace le
 * code d'avant et débloque l'enfant sur les postes de toutes ses classes.
 */
final readonly class ChildPinChanger
{
    public function __construct(
        private PinHasher $pins,
        private ClassroomRepository $classrooms,
    ) {
    }

    /**
     * @throws InvalidPinException
     */
    public function change(Child $child, string $pin): void
    {
        $kind = PinKind::forLevel($child->level());
        $child->changePin($this->pins->hash(ChildPin::fromString($pin, $kind)->value), $kind);
        foreach ($this->classrooms->findMemberships($child->id()) as $member) {
            $member->resetPinFailures();
        }
    }
}
