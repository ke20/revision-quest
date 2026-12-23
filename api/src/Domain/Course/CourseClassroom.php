<?php

declare(strict_types=1);

namespace App\Domain\Course;

use App\Domain\Classroom\Classroom;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Une classe à qui un chapitre est donné. Seul Course crée et retire ses destinataires.
 */
#[ORM\Entity]
#[ORM\Table(name: 'course_classroom')]
#[ORM\Index(name: 'course_classroom_classroom', columns: ['classroom_id'])]
#[ORM\HasLifecycleCallbacks]
class CourseClassroom
{
    use TimestampsTrait;

    /**
     * @internal par Course
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'classrooms')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Course $course,
        // la classe supprimée, ses chapitres reçus partent avec elle
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Classroom $classroom,
    ) {
        $this->stampCreation();
    }

    public function course(): Course
    {
        return $this->course;
    }

    public function classroom(): Classroom
    {
        return $this->classroom;
    }
}
