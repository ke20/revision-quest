<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildProgress;

use App\Application\Bus\QueryBus;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressInput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Http\Children\ProgressJson;
use App\Infrastructure\Http\Events\EventJson;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\Sync\SyncJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/progress : le suivi d'un enfant pour ses parents. `before` : la suite des erreurs.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetChildProgressAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/progress', name: 'children_progress', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, Request $request, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $before = null;
        if ($request->query->has('before')) {
            $before = \DateTimeImmutable::createFromFormat(\DATE_RFC3339_EXTENDED, (string) $request->query->get('before'))
                ?: \DateTimeImmutable::createFromFormat(\DATE_ATOM, (string) $request->query->get('before'))
                ?: null;
            if (!$before instanceof \DateTimeImmutable) {
                return Problem::of(ProblemType::Validation, ['violations' => [['field' => 'before', 'message' => 'Date ISO 8601 attendue (2026-12-07T10:00:00Z).']]]);
            }
        }

        $progress = $this->queryBus->ask(new GetChildProgressInput($user->id(), $childId, $before));

        return new JsonResponse(
            [
                'child' => ChildJson::of($progress->child),
                'save' => $progress->save instanceof SaveOutput ? SyncJson::envelope($progress->save) : null,
                'worlds' => array_map(ProgressJson::world(...), $progress->worlds),
                'mistakes' => array_map(EventJson::of(...), $progress->mistakes),
                'playTime' => ProgressJson::playTime($progress->playTime),
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
