<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\ListCourses;

use App\Application\Bus\QueryBus;
use App\Application\Query\Course\CourseOutput;
use App\Application\Query\Course\ListCourses\ListCoursesInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/courses : les chapitres que l'adulte voit ; `childId` : seulement ceux d'un de ses enfants (pas pour son
 * assistant IA, qui ne voit aucun enfant).
 */
#[AsController]
#[IsGranted('ROLE_COURSE_WRITER')]
final readonly class ListCoursesAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/courses', name: 'courses_list', methods: ['GET'])]
    public function __invoke(Request $request, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $childId = null;
        if ($request->query->has('childId')) {
            if ($user->isAssistant()) {
                return Problem::of(ProblemType::Validation, ['violations' => [['field' => 'childId', 'message' => 'Un assistant ne filtre pas les chapitres par enfant.']]]);
            }
            try {
                $childId = ChildId::fromString((string) $request->query->get('childId'));
            } catch (\InvalidArgumentException) {
                return Problem::of(ProblemType::Validation, ['violations' => [['field' => 'childId', 'message' => 'Un identifiant d\'enfant (UUID v4).']]]);
            }
        }
        $output = $this->queryBus->ask(new ListCoursesInput($user->id(), $childId));

        return new JsonResponse(
            array_map(static fn (CourseOutput $course): array => CourseJson::forUser($course, $user), $output->courses),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
