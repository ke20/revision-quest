<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Classroom\Subject;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;

/**
 * Les e-mails des classes, aux parents d'un enfant : rattachement ou départ par un autre parent, élève retiré par
 * l'enseignant, classe supprimée, élève bloqué sur les postes de la classe, nouveau code choisi par l'enseignant. Les
 * adresses du parent et de l'enseignant y sont masquées (Email::hint()).
 */
interface ClassroomNotifier
{
    /**
     * @param list<Subject>|null $subjects les matières de la classe, null pour toutes
     */
    public function childJoined(Email $to, Pseudo $pseudo, string $byHint, string $classroomName, string $teacherHint, ?array $subjects): void;

    public function childLeft(Email $to, Pseudo $pseudo, string $byHint, string $classroomName, string $teacherHint): void;

    public function childRemoved(Email $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void;

    public function classroomDeleted(Email $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void;

    public function pupilBlocked(Email $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void;

    public function pupilPinChanged(Email $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void;
}
