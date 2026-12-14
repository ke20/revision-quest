<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockDeviceChild;

use App\Application\Bus\CommandHandler;
use App\Application\Service\ChildPinVerifier;
use App\Application\Service\ClassroomPinChecker;
use App\Application\Service\DeviceLocator;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\DeviceChild;

/**
 * Un enfant se déverrouille avec son code, là où l'appareil le demande (Device::requiresPin()). Après
 * DeviceChild::MAX_PIN_ATTEMPTS codes faux de suite, son profil est retiré de l'appareil. Code pas demandé : déjà
 * déverrouillé.
 *
 * Un élève relié par la liste de sa classe (poste de classe) : ses codes faux sont comptés par la classe, comme par
 * UnlockClassPupil (bloqué, il ne se déverrouille plus ; son profil reste sur le poste).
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
        if ($link->classroom() instanceof Classroom) {
            $classroom = $this->classrooms->lockForChild($link->classroom()->id(), $child->id());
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
}
