<?php

declare(strict_types=1);

namespace App\Application\Query\Course\ListCourses;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Course\CoursesOutput;
use App\Application\Service\CourseViewer;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\Course;
use App\Domain\Course\CourseRepository;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

final readonly class ListCoursesHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private CourseRepository $courses,
        private CourseViewer $viewer,
    ) {
    }

    public function __invoke(ListCoursesInput $input): CoursesOutput
    {
        $courses = $this->courses->findVisibleTo($input->adultId);
        if ($input->childId instanceof ChildId) {
            $child = $this->children->getForGuardian($input->childId, $input->adultId);
            $memberships = $this->classrooms->findMemberships($child->id());
            $classroomIds = array_map(
                static fn (ClassroomChild $membership): string => $membership->classroom()->id()->value,
                $memberships,
            );
            $courses = array_values(array_filter(
                $courses,
                static fn (Course $course): bool => $course->reachesChild($child->id(), $memberships) || [] !== array_filter(
                    $course->classrooms(),
                    static fn (Classroom $classroom): bool => \in_array($classroom->id()->value, $classroomIds, true),
                ),
            ));
        }

        return new CoursesOutput($this->viewer->view($input->adultId, $courses));
    }
}
