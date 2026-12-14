<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreateClassPostCode;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\ClassPostCode;
use App\Domain\Device\ClassPostCodeRepository;
use App\Domain\Device\Secret;

/**
 * L'enseignant crée un code pour préparer un ordinateur de l'école comme poste de sa classe (valable 10 minutes, une
 * seule fois).
 */
final readonly class CreateClassPostCodeHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private ClassPostCodeRepository $postCodes,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(CreateClassPostCodeInput $input): CreateClassPostCodeOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $code = Secret::unusedCode(ClassPostCode::LENGTH, fn (string $code): bool => $this->postCodes->findByHash($this->hasher->hash($code)) instanceof ClassPostCode);
        $postCode = ClassPostCode::issue($classroom, $this->hasher->hash($code));
        $this->postCodes->add($postCode);

        return new CreateClassPostCodeOutput($code, $postCode->expiresAt());
    }
}
