<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockDeviceChild;

use App\Application\Bus\CommandHandler;
use App\Application\Service\ChildPinVerifier;
use App\Application\Service\ClassroomPinChecker;
use App\Application\Service\DeviceLocator;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Exception\PupilBlockedException;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceChild;
use App\Domain\Family\ChildId;

/**
 * Un enfant se déverrouille avec son code, là où l'appareil le demande (Device::requiresPin()). Après
 * DeviceChild::MAX_PIN_ATTEMPTS codes faux de suite, son profil est retiré de l'appareil. Code pas demandé : déjà
 * déverrouillé.
 *
 * Sur un poste de classe, le compteur dépend du poste, pas du lien : un élève relié par la liste de sa classe, ou
 * relié par sa carte à un poste qui porte une de ses classes, a ses codes faux comptés par la classe, comme par
 * UnlockClassPupil (bloqué dans une classe du poste, il ne se déverrouille plus ; son profil reste sur le poste).
 */
final readonly class UnlockDeviceChildHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ChildPinVerifier $pins,
        private ClassroomRepository $classrooms,
        private ClassroomPinChecker $classroomPins,
    ) {
    }

    public function __invoke(UnlockDeviceChildInput $input): UnlockDeviceChildOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $link = $device->linkOf($input->childId);
        $child = $link->child();
        if (!$device->requiresPin($input->childId)) {
            return new UnlockDeviceChildOutput(true, DeviceChild::MAX_PIN_ATTEMPTS);
        }
        $classroom = $this->countingClassroom($device, $link, $input->childId);
        if ($classroom instanceof Classroom) {
            $attemptsLeft = $this->classroomPins->check($classroom, $child->id(), $input->pin);
            if (null !== $attemptsLeft) {
                return new UnlockDeviceChildOutput(false, $attemptsLeft);
            }
            $device->unlock($input->childId);

            return new UnlockDeviceChildOutput(true, DeviceChild::MAX_PIN_ATTEMPTS);
        }
        if ($this->pins->matches($child, $input->pin)) {
            $device->unlock($input->childId);

            return new UnlockDeviceChildOutput(true, DeviceChild::MAX_PIN_ATTEMPTS);
        }

        return new UnlockDeviceChildOutput(false, $device->recordWrongPin($input->childId));
    }

    /**
     * La classe qui compte les essais de cet enfant sur ce poste, verrouillée : celle de son lien, sinon une classe
     * portée par le poste dont il est élève (toutes verrouillées par id croissant ; bloqué dans l'une d'elles : refusé).
     * Null hors d'un poste de classe : le compteur de l'appareil.
     *
     * @throws PupilBlockedException
     */
    private function countingClassroom(Device $device, DeviceChild $link, ChildId $childId): ?Classroom
    {
        if ($link->classroom() instanceof Classroom) {
            return $this->classrooms->lockForChild($link->classroom()->id(), $childId);
        }
        $ids = [];
        foreach ($device->classroomLinks() as $carried) {
            if (null !== $carried->classroom()->member($childId)) {
                $ids[] = $carried->classroom()->id();
            }
        }
        usort($ids, static fn (ClassroomId $a, ClassroomId $b): int => strcmp($a->value, $b->value));
        $locked = array_map(fn (ClassroomId $id): Classroom => $this->classrooms->lockForChild($id, $childId), $ids);
        foreach ($locked as $classroom) {
            if ($classroom->getMember($childId)->isBlocked()) {
                throw PupilBlockedException::in($classroom->id(), $childId);
            }
        }

        return $locked[0] ?? null;
    }
}
