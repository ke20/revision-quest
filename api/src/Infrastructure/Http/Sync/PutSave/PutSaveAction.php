<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Sync\PutSave;

use App\Application\Bus\CommandBus;
use App\Application\Command\Sync\PutSave\PutSaveInput;
use App\Domain\Family\ChildId;
use App\Domain\Sync\SaveData;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\JsonDate;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Http\Sync\SyncJson;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * PUT /api/sync/{childId} : écrit la sauvegarde fusionnée par le jeu, si personne n'a écrit depuis sa lecture ; sinon
 * 409 avec la copie actuelle, que le jeu refusionne.
 */
#[AsController]
final readonly class PutSaveAction
{
    /** Le corps : la sauvegarde (SaveData::MAX_BYTES) et son enveloppe JSON (baseVersion, espaces). */
    public const int MAX_BODY_BYTES = SaveData::MAX_BYTES + 1024;

    public function __construct(
        private CommandBus $commandBus,
        private ContractSchema $schema,
        #[Target('sync_device_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/sync/{childId}', name: 'sync_put', requirements: ['childId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(ChildId $childId, Request $request, #[JsonPayload] PutSavePayload $payload): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        RateLimit::consume($this->limiter->create(RateLimit::deviceChildKey($key->value, $childId->value)));
        if (\strlen($request->getContent()) > self::MAX_BODY_BYTES) {
            return Problem::response(413);
        }

        // relu en objets : le Payload l'a décodée en tableaux, où un objet vide deviendrait une liste
        $body = json_decode($request->getContent(), false, flags: \JSON_THROW_ON_ERROR);
        $data = $body instanceof \stdClass ? $body->data : null;
        $violations = $this->schema->violations($data, 'profile-save.yaml#/ProfileSave', 'data');
        if ([] !== $violations) {
            return Problem::of(ProblemType::Validation, ['violations' => $violations]);
        }
        $json = json_encode($data, \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_UNICODE | \JSON_UNESCAPED_SLASHES | \JSON_PRESERVE_ZERO_FRACTION);
        if (\strlen($json) > SaveData::MAX_BYTES) {
            return Problem::response(413);
        }

        $output = $this->commandBus->dispatch(new PutSaveInput($key, $childId, $payload->baseVersion, SaveData::fromJson($json)));
        if (!$output->written) {
            return Problem::of(ProblemType::SaveConflict, ['current' => SyncJson::envelope($output->save)]);
        }

        return new JsonResponse(
            ['version' => $output->save->version, 'updatedAt' => JsonDate::format($output->save->updatedAt)],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
