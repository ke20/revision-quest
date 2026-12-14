<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Bus\EventBus;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\Event\PupilBlocked;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\PupilBlockedException;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\PinNotSetException;

/**
 * Le code d'un élève sur un poste de sa classe : ses codes faux sont comptés par la classe (ClassroomChild), sur tous
 * ses postes. Au dernier essai, l'élève est bloqué et ses parents prévenus (PupilBlocked). La classe doit être
 * verrouillée par l'appelant (ClassroomRepository::lockForChild()) : deux postes ne comptent pas le même essai.
 */
final readonly class ClassroomPinChecker
{
    public function __construct(
        private ChildPinVerifier $pins,
        private EventBus $events,
    ) {
    }

    /**
     * @return int|null null : code juste (essais remis à zéro) ; sinon les essais qui restent (0 : élève bloqué)
     *
     * @throws ClassroomNotFoundException l'enfant n'est pas dans la classe
     * @throws PupilBlockedException
     * @throws PinNotSetException
     */
    public function check(Classroom $classroom, ChildId $childId, string $pin): ?int
    {
        $member = $classroom->getMember($childId);
        if ($member->isBlocked()) {
            throw PupilBlockedException::in($classroom->id(), $childId);
        }
        if ($this->pins->matches($member->child(), $pin)) {
            $member->resetPinFailures();

            return null;
        }
        $attemptsLeft = $member->recordWrongPin();
        if (0 === $attemptsLeft) {
            $this->events->publish(new PupilBlocked($childId->value, $classroom->name()->value, $classroom->teacher()->email()->hint()));
        }

        return $attemptsLeft;
    }
}
