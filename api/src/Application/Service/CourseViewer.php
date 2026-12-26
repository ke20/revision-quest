<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Query\Course\CourseOutput;
use App\Application\Query\Course\CourseRecipientOutput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\Course;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Les chapitres vus par un adulte : parmi leurs destinataires, seulement ceux qu'il voit. Un parent : ses enfants et les
 * classes de ses enfants. Un enseignant : ses classes, et les élèves d'une de ses classes par laquelle le chapitre leur
 * parvient (Course::reachesPupilsOf(), même règle que pour le leur donner dans CourseRecipients).
 */
final readonly class CourseViewer
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
    ) {
    }

    /**
     * @param list<Course> $courses
     *
     * @return list<CourseOutput>
     */
    public function view(AdultId $adultId, array $courses, bool $withContent = false): array
    {
        $taught = $this->classrooms->findByTeacher($adultId);
        $childrenClassrooms = [];
        $children = $this->children->findByGuardian($adultId);
        if ([] !== $children) {
            foreach ($this->classrooms->findMemberships(...array_map(static fn (Child $child): ChildId => $child->id(), $children)) as $membership) {
                $childrenClassrooms[$membership->classroom()->id()->value] = true;
            }
        }

        return array_map(fn (Course $course): CourseOutput => new CourseOutput(
            $course->id()->value,
            $course->path(),
            $course->level()->value,
            $course->subject()->value,
            $course->title(),
            $course->icon(),
            $course->version(),
            $course->createdAt(),
            $course->updatedAt(),
            $course->author()?->email()->hint(),
            $course->isEditableBy($adultId),
            $this->children($course, $adultId, $taught),
            $this->classroomsOf($course, $adultId, $childrenClassrooms),
            $withContent ? $course->content()->json : null,
        ), $courses);
    }

    /**
     * @param list<Classroom> $taught
     *
     * @return list<CourseRecipientOutput>
     */
    private function children(Course $course, AdultId $adultId, array $taught): array
    {
        $recipients = [];
        foreach ($course->children() as $child) {
            $name = $child->isGuardian($adultId) ? $child->pseudo()->value : $this->nameInClassrooms($child, $taught, $course);
            if (null !== $name) {
                $recipients[] = new CourseRecipientOutput($child->id()->value, $name);
            }
        }

        return $recipients;
    }

    /**
     * @param array<string, true> $childrenClassrooms les classes des enfants de l'adulte, par id
     *
     * @return list<CourseRecipientOutput>
     */
    private function classroomsOf(Course $course, AdultId $adultId, array $childrenClassrooms): array
    {
        $recipients = [];
        foreach ($course->classrooms() as $classroom) {
            if ($classroom->isTaughtBy($adultId) || isset($childrenClassrooms[$classroom->id()->value])) {
                $recipients[] = new CourseRecipientOutput($classroom->id()->value, $classroom->name()->value);
            }
        }

        return $recipients;
    }

    /**
     * Le nom de l'élève dans une classe de l'enseignant par laquelle le chapitre lui parvient ; null s'il n'est dans
     * aucune.
     *
     * @param list<Classroom> $taught
     */
    private function nameInClassrooms(Child $child, array $taught, Course $course): ?string
    {
        foreach ($taught as $classroom) {
            $member = $classroom->member($child->id());
            if (null !== $member && $course->reachesPupilsOf($classroom)) {
                return $member->displayName()->value;
            }
        }

        return null;
    }
}
