<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\CreateClassroom;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Exception\TooManyClassroomsException;
use App\Domain\Classroom\JoinCode;

/**
 * Crée une classe, avec un code pour les parents ; l'adulte qui la crée (un compte enseignant) en est l'enseignant.
 * Au plus Classroom::MAX_PER_TEACHER classes par adulte.
 */
final readonly class CreateClassroomHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(CreateClassroomInput $input): CreateClassroomOutput
    {
        $teacher = $this->adults->get($input->adultId);
        $teacher->requireRole(Role::Teacher);
        if ($this->classrooms->countByTeacher($input->adultId) >= Classroom::MAX_PER_TEACHER) {
            throw TooManyClassroomsException::of($input->adultId);
        }
        $classroom = Classroom::create($teacher, $input->name, $input->subjects, $this->newJoinCode());
        $this->classrooms->add($classroom);

        return new CreateClassroomOutput($classroom->id());
    }

    private function newJoinCode(): JoinCode
    {
        return JoinCode::generate(fn (JoinCode $code): bool => $this->classrooms->findByJoinCode($code) instanceof Classroom);
    }
}
