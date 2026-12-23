<?php

declare(strict_types=1);

namespace App\Application\Command\Course\CreateCourse;

use App\Application\Bus\CommandHandler;
use App\Application\Service\CourseRecipients;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Course\Course;
use App\Domain\Course\CourseOrigin;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\TooManyCoursesException;

/**
 * Un parent ou un enseignant ajoute un chapitre, dont il est l'auteur : Course::MAX_PER_AUTHOR chapitres au plus. Un
 * compte sans rôle n'en ajoute pas.
 */
final readonly class CreateCourseHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private CourseRepository $courses,
        private CourseRecipients $recipients,
    ) {
    }

    public function __invoke(CreateCourseInput $input): CreateCourseOutput
    {
        $adult = $this->adults->get($input->adultId);
        $role = $adult->role() ?? Role::Parent;
        $adult->requireRole($role);
        if ($this->courses->countByAuthor($adult->id()) >= Course::MAX_PER_AUTHOR) {
            throw TooManyCoursesException::for($adult->id());
        }
        $origin = Role::Teacher === $role ? CourseOrigin::Classroom : CourseOrigin::Family;
        $course = Course::write($origin, $adult, $input->level, $input->subject, $input->content);
        $this->recipients->give($course, $adult, $input->childIds, $input->classroomIds, 'recipients');
        $this->courses->add($course);

        return new CreateCourseOutput($course->id());
    }
}
