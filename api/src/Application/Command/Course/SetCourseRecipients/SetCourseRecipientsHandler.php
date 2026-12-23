<?php

declare(strict_types=1);

namespace App\Application\Command\Course\SetCourseRecipients;

use App\Application\Bus\CommandHandler;
use App\Application\Service\CourseRecipients;
use App\Domain\Account\AdultRepository;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\CourseReadOnlyException;

/**
 * Un adulte qui peut modifier le chapitre choisit à qui il est donné, parmi les destinataires qu'il voit.
 */
final readonly class SetCourseRecipientsHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private CourseRepository $courses,
        private CourseRecipients $recipients,
    ) {
    }

    public function __invoke(SetCourseRecipientsInput $input): SetCourseRecipientsOutput
    {
        $course = $this->courses->getVisibleTo($input->courseId, $input->adultId);
        if (!$course->isEditableBy($input->adultId)) {
            throw CourseReadOnlyException::for($course->id(), $input->adultId);
        }
        $this->recipients->give($course, $this->adults->get($input->adultId), $input->childIds, $input->classroomIds);

        return new SetCourseRecipientsOutput();
    }
}
