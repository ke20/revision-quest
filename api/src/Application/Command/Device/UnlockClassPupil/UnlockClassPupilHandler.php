<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockClassPupil;

use App\Application\Bus\CommandHandler;
use App\Application\Service\ClassroomPinChecker;
use App\Application\Service\DeviceLocator;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;

/**
 * Sur un poste de classe, l'élève choisit son nom dans la liste de sa classe et tape son propre code : il est relié
 * au poste par la classe et déverrouillé. Ses codes faux sont comptés par la classe (ClassroomPinChecker).
 */
final readonly class UnlockClassPupilHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ClassroomRepository $classrooms,
        private ClassroomPinChecker $checker,
    ) {
    }

    public function __invoke(UnlockClassPupilInput $input): UnlockClassPupilOutput
    {
        $device = $this->locator->get($input->deviceKey);
        if (!$device->carries($input->classroomId)) {
            throw ClassroomNotFoundException::withId($input->classroomId);
        }
        $classroom = $this->classrooms->lockForChild($input->classroomId, $input->childId);
        $attemptsLeft = $this->checker->check($classroom, $input->childId, $input->pin);
        if (null !== $attemptsLeft) {
            return UnlockClassPupilOutput::wrongPin($attemptsLeft);
        }
        $device->linkThroughClassroom($classroom->getMember($input->childId)->child(), $classroom);

        return UnlockClassPupilOutput::unlocked($device->id(), $device->isShared());
    }
}
