<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\DeleteClassroom;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ClassroomDeleted;

/**
 * L'enseignant supprime sa classe (fin d'année) : les enfants restent, seuls leurs rattachements partent ; leurs
 * parents en sont prévenus.
 */
final readonly class DeleteClassroomHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private EventBus $events,
    ) {
    }

    public function __invoke(DeleteClassroomInput $input): DeleteClassroomOutput
    {
        $classroom = $this->classrooms->lockForTeacher($input->classroomId, $input->adultId);
        $this->events->publish(ClassroomDeleted::of($classroom));
        $this->classrooms->remove($classroom);

        return new DeleteClassroomOutput();
    }
}
