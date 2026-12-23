<?php

declare(strict_types=1);

namespace App\Application\Command\Course\DeleteCourse;

use App\Application\Bus\CommandHandler;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\CourseReadOnlyException;

/**
 * Un adulte qui peut modifier le chapitre le supprime, pour tous ses destinataires.
 */
final readonly class DeleteCourseHandler implements CommandHandler
{
    public function __construct(
        private CourseRepository $courses,
    ) {
    }

    public function __invoke(DeleteCourseInput $input): DeleteCourseOutput
    {
        $course = $this->courses->getVisibleTo($input->courseId, $input->adultId);
        if (!$course->isEditableBy($input->adultId)) {
            throw CourseReadOnlyException::for($course->id(), $input->adultId);
        }
        $this->courses->remove($course);

        return new DeleteCourseOutput();
    }
}
