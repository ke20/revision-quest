<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\DeleteCourse;

use App\Application\Bus\CommandBus;
use App\Application\Command\Course\DeleteCourse\DeleteCourseInput;
use App\Domain\Course\CourseId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/courses/{courseId} : supprimer un chapitre, pour tous ses destinataires.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteCourseAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/courses/{courseId}', name: 'courses_delete', requirements: ['courseId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(CourseId $courseId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new DeleteCourseInput($user->id(), $courseId));

        return new Response(status: 204);
    }
}
