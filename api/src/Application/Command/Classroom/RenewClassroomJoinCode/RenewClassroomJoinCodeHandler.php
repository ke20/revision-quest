<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RenewClassroomJoinCode;

use App\Application\Bus\CommandHandler;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\JoinCode;

/**
 * L'enseignant change le code de sa classe (il a trop circulé) : l'ancien ne marche plus, les élèves restent.
 */
final readonly class RenewClassroomJoinCodeHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(RenewClassroomJoinCodeInput $input): RenewClassroomJoinCodeOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $classroom->renewJoinCode(JoinCode::generate(fn (JoinCode $code): bool => $this->classrooms->findByJoinCode($code) instanceof Classroom));

        return new RenewClassroomJoinCodeOutput();
    }
}
