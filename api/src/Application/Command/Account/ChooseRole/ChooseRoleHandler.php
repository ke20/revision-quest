<?php

declare(strict_types=1);

namespace App\Application\Command\Account\ChooseRole;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\CourseRepository;
use App\Domain\Family\ChildRepository;

/**
 * Le rôle du compte (parent ou enseignant), choisi après la politique de confidentialité. Il se change tant que le
 * compte ne suit aucun enfant, n'a aucune classe et n'a écrit aucun chapitre (l'origine d'un chapitre, famille ou
 * classe, vient du rôle de son auteur) ; ensuite il est fixé.
 */
final readonly class ChooseRoleHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private CourseRepository $courses,
    ) {
    }

    public function __invoke(ChooseRoleInput $input): ChooseRoleOutput
    {
        $adult = $this->adults->get($input->adultId);
        $adult->chooseRole(
            $input->role,
            $this->children->countByGuardian($input->adultId) > 0
                || $this->classrooms->countByTeacher($input->adultId) > 0
                || $this->courses->countByAuthor($input->adultId) > 0,
        );

        return new ChooseRoleOutput();
    }
}
