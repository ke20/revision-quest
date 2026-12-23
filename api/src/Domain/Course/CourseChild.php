<?php

declare(strict_types=1);

namespace App\Domain\Course;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un enfant à qui un chapitre est donné. Seul Course crée et retire ses destinataires.
 */
#[ORM\Entity]
#[ORM\Table(name: 'course_child')]
#[ORM\Index(name: 'course_child_child', columns: ['child_id'])]
#[ORM\HasLifecycleCallbacks]
class CourseChild
{
    use TimestampsTrait;

    /**
     * @internal par Course
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'children')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Course $course,
        // l'enfant supprimé, ses chapitres reçus partent avec lui
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
    ) {
        $this->stampCreation();
    }

    public function course(): Course
    {
        return $this->course;
    }

    public function child(): Child
    {
        return $this->child;
    }
}
