<?php

declare(strict_types=1);

namespace App\Application\Command\Course\UpdateCourse;

use App\Application\Bus\CommandHandler;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\CourseReadOnlyException;

/**
 * Un adulte qui peut modifier le chapitre en remplace le contenu, si personne ne l'a modifié depuis sa lecture.
 */
final readonly class UpdateCourseHandler implements CommandHandler
{
    public function __construct(
        private CourseRepository $courses,
    ) {
    }

    public function __invoke(UpdateCourseInput $input): UpdateCourseOutput
    {
        $course = $this->courses->getVisibleTo($input->courseId, $input->adultId);
        if (!$course->isEditableBy($input->adultId)) {
            throw CourseReadOnlyException::for($course->id(), $input->adultId);
        }

        return new UpdateCourseOutput($course->rewrite($input->baseVersion, $input->content));
    }
}
