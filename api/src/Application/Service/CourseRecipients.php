<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\Course;
use App\Domain\Course\Exception\InvalidCourseException;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Choisit à qui un chapitre est donné. Un parent le donne à ses enfants (les destinataires d'une autre famille
 * restent) ; un enseignant à ses classes qui ont la matière du chapitre, ou à des élèves d'une de ces classes
 * (Course::reachesPupilsOf()).
 */
final readonly class CourseRecipients
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
    ) {
    }

    /**
     * @param list<ChildId> $childIds
     * @param list<ClassroomId> $classroomIds
     * @param string $field le champ qui porte les destinataires dans la requête (`recipients`), vide à la racine
     *
     * @throws InvalidCourseException
     */
    public function give(Course $course, Adult $adult, array $childIds, array $classroomIds, string $field = ''): void
    {
        $prefix = '' === $field ? '' : $field.'.';
        if (Role::Teacher === $adult->role()) {
            $this->giveAsTeacher($course, $adult, $childIds, $classroomIds, $prefix);

            return;
        }
        if ([] !== $classroomIds) {
            throw InvalidCourseException::field($prefix.'classroomIds', 'Un parent donne un chapitre à ses enfants, pas à une classe.');
        }
        $mine = [];
        foreach ($this->children->findByGuardian($adult->id()) as $child) {
            $mine[$child->id()->value] = $child;
        }
        $given = [];
        foreach ($childIds as $childId) {
            $given[] = $mine[$childId->value] ?? throw InvalidCourseException::field($prefix.'childIds', 'Un enfant inconnu.');
        }
        $course->giveToChildren($given, static fn (Child $child): bool => $child->isGuardian($adult->id()));
    }

    /**
     * @param list<ChildId> $childIds
     * @param list<ClassroomId> $classroomIds
     */
    private function giveAsTeacher(Course $course, Adult $adult, array $childIds, array $classroomIds, string $prefix): void
    {
        $taught = [];
        foreach ($this->classrooms->findByTeacher($adult->id()) as $classroom) {
            $taught[$classroom->id()->value] = $classroom;
        }
        $classrooms = [];
        foreach ($classroomIds as $classroomId) {
            $classroom = $taught[$classroomId->value] ?? throw InvalidCourseException::field($prefix.'classroomIds', 'Une classe inconnue.');
            if (!$course->reachesPupilsOf($classroom)) {
                throw InvalidCourseException::field($prefix.'classroomIds', \sprintf('La matière du chapitre n\'est pas une matière de la classe « %s ».', $classroom->name()->value));
            }
            $classrooms[] = $classroom;
        }
        $children = [];
        foreach ($childIds as $childId) {
            $children[] = $this->pupil($childId, $taught, $course, $prefix);
        }
        $course->giveToChildren($children, static fn (): bool => true);
        $course->giveToClassrooms($classrooms);
    }

    /**
     * @param array<string, Classroom> $taught
     */
    private function pupil(ChildId $childId, array $taught, Course $course, string $prefix): Child
    {
        $member = null;
        foreach ($taught as $classroom) {
            $found = $classroom->member($childId);
            if (null === $found) {
                continue;
            }
            $member = $found;
            if ($course->reachesPupilsOf($classroom)) {
                return $found->child();
            }
        }

        throw null === $member ? InvalidCourseException::field($prefix.'childIds', 'Un élève inconnu.') : InvalidCourseException::field($prefix.'childIds', 'La matière du chapitre n\'est pas une matière de la classe de cet élève.');
    }
}
