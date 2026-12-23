<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Query\Course\CourseOutput;
use App\Application\Query\Course\CourseRecipientOutput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\Course;
use App\Domain\Family\Child;

/**
 * Les chapitres vus par un adulte : parmi leurs destinataires, seulement ceux qu'il voit (ses enfants pour un parent,
 * ses classes et leurs élèves pour un enseignant, les classes de ses enfants pour un parent).
 */
final readonly class CourseViewer
{
    public function __construct(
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
            $this->classroomsOf($course, $adultId),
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
            $name = $child->isGuardian($adultId) ? $child->pseudo()->value : $this->nameInClassrooms($child, $taught);
            if (null !== $name) {
                $recipients[] = new CourseRecipientOutput($child->id()->value, $name);
            }
        }

        return $recipients;
    }

    /**
     * @return list<CourseRecipientOutput>
     */
    private function classroomsOf(Course $course, AdultId $adultId): array
    {
        $recipients = [];
        foreach ($course->classrooms() as $classroom) {
            $visible = $classroom->isTaughtBy($adultId) || [] !== array_filter(
                $classroom->children(),
                static fn (ClassroomChild $member): bool => $member->child()->isGuardian($adultId),
            );
            if ($visible) {
                $recipients[] = new CourseRecipientOutput($classroom->id()->value, $classroom->name()->value);
            }
        }

        return $recipients;
    }

    /**
     * @param list<Classroom> $taught
     */
    private function nameInClassrooms(Child $child, array $taught): ?string
    {
        foreach ($taught as $classroom) {
            $member = $classroom->member($child->id());
            if (null !== $member) {
                return $member->displayName()->value;
            }
        }

        return null;
    }
}
