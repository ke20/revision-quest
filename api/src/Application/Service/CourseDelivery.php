<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\Course;
use App\Domain\Course\CourseOrigin;
use App\Domain\Course\CourseRepository;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\Exception\ChildNotLinkedException;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\ChildId;

/**
 * Les chapitres qu'un enfant reçoit sur un appareil, s'il y est relié et déverrouillé. Sur un appareil familial ou un
 * poste partagé : ceux de sa famille, et ceux des enseignants de ses classes (donnés à la classe, ou à l'élève tant
 * qu'il est dans une classe de l'enseignant). Sur un poste de classe : seulement ceux de l'enseignant de la classe par
 * laquelle l'élève y est relié.
 */
final readonly class CourseDelivery
{
    public function __construct(
        private DeviceLocator $locator,
        private ClassroomRepository $classrooms,
        private CourseRepository $courses,
    ) {
    }

    /**
     * @return list<DeliveredCourse> du plus récemment modifié au plus ancien
     *
     * @throws UnknownDeviceException
     * @throws ChildNotLinkedException
     * @throws DeviceActionRefusedException verrouillé
     */
    public function coursesFor(DeviceKey $key, ChildId $childId): array
    {
        $device = $this->locator->get($key);
        $device->assertUnlocked($childId);
        $post = $device->linkOf($childId)->classroom();
        $memberships = $this->classrooms->findMemberships($childId);
        $classrooms = $post instanceof Classroom
            ? [$post]
            : array_map(static fn (ClassroomChild $membership): Classroom => $membership->classroom(), $memberships);

        $delivered = [];
        foreach ($this->courses->findGivenTo($childId, ...array_map(static fn (Classroom $classroom): ClassroomId => $classroom->id(), $classrooms)) as $course) {
            $from = $this->from($course, $childId, $classrooms, $memberships, $post);
            if (false !== $from) {
                $delivered[] = new DeliveredCourse($course, $from);
            }
        }

        return $delivered;
    }

    /**
     * La classe qui donne le chapitre à l'enfant, null pour sa famille, false s'il ne le reçoit pas ici.
     *
     * @param list<Classroom> $classrooms les classes de l'enfant, ou celle du poste de classe
     * @param list<ClassroomChild> $memberships
     */
    private function from(Course $course, ChildId $childId, array $classrooms, array $memberships, ?Classroom $post): Classroom|false|null
    {
        if (CourseOrigin::Family === $course->origin()) {
            return $post instanceof Classroom || !$course->isGivenToChild($childId) ? false : null;
        }
        foreach ($course->classrooms() as $classroom) {
            foreach ($classrooms as $mine) {
                if ($mine->id()->equals($classroom->id())) {
                    return $mine;
                }
            }
        }
        if (!$course->isGivenToChild($childId)) {
            return false;
        }
        $teacherClassroom = $course->teacherClassroomOf($memberships);
        if (!$teacherClassroom instanceof Classroom) {
            return false;
        }
        if ($post instanceof Classroom) {
            return $post->id()->equals($teacherClassroom->id()) || $post->isTaughtBy($teacherClassroom->teacher()->id()) ? $post : false;
        }

        return $teacherClassroom;
    }
}
