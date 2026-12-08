<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Sync\GetSave;

use App\Application\Bus\QueryBus;
use App\Application\Query\Sync\GetSave\GetSaveInput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Http\Sync\SyncJson;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * GET /api/sync/{childId} : la copie du serveur, que le jeu fusionne avec la sienne. 204 si rien encore.
 */
#[AsController]
final readonly class GetSaveAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('sync_device_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/sync/{childId}', name: 'sync_get', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, Request $request): Response
    {
        $key = DeviceCookie::requiredKey($request);
        RateLimit::consume($this->limiter->create(RateLimit::deviceChildKey($key->value, $childId->value)));
        $save = $this->queryBus->ask(new GetSaveInput($key, $childId))->save;
        if (!$save instanceof SaveOutput) {
            return new Response(status: 204, headers: ['Cache-Control' => 'no-store']);
        }

        return new JsonResponse(SyncJson::envelope($save), headers: ['Cache-Control' => 'no-store']);
    }
}
