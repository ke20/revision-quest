<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\SetClassroomChildPin;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Application\Service\ChildPinChanger;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\PupilPinChanged;

/**
 * L'enseignant choisit un nouveau code avec un élève de sa classe (code oublié, élève bloqué), sans le parent. C'est
 * le code de l'enfant, le même à la maison : l'élève est débloqué dans toutes ses classes et ses parents en sont
 * prévenus.
 */
final readonly class SetClassroomChildPinHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private ChildPinChanger $pins,
        private EventBus $events,
    ) {
    }

    public function __invoke(SetClassroomChildPinInput $input): SetClassroomChildPinOutput
    {
        $classroom = $this->classrooms->lockForTeacher($input->classroomId, $input->adultId);
        $this->pins->change($classroom->getMember($input->childId)->child(), $input->pin);
        $this->events->publish(new PupilPinChanged(
            $input->childId->value,
            $input->adultId->value,
            $classroom->name()->value,
            $classroom->teacher()->email()->hint(),
        ));

        return new SetClassroomChildPinOutput();
    }
}
