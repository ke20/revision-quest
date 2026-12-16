<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Events\PostEvents;

use App\Application\Bus\CommandBus;
use App\Application\Command\Progress\RecordEvents\EventInput;
use App\Application\Command\Progress\RecordEvents\RecordEventsInput;
use App\Domain\Family\ChildId;
use App\Domain\Progress\EventId;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\RateLimit;
use Symfony\Component\Clock\Clock;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * POST /api/children/{childId}/events : un lot d'erreurs et de sessions envoyé par le jeu. 202 avec le nombre
 * d'événements nouveaux et déjà reçus : le jeu retire tout le lot de sa file.
 */
#[AsController]
final readonly class PostEventsAction
{
    /** Un événement plus loin dans le futur : horloge de l'appareil fausse. */
    private const string MAX_AHEAD = '+24 hours';

    public function __construct(
        private CommandBus $commandBus,
        private ContractSchema $schema,
        #[Target('events_device_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/children/{childId}/events', name: 'events_post', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, Request $request, #[JsonPayload] PostEventsPayload $payload): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        RateLimit::consume($this->limiter->create(RateLimit::deviceChildKey($key->value, $childId->value)));

        // relu en objets, comme le schéma les attend
        $body = json_decode($request->getContent(), false, flags: \JSON_THROW_ON_ERROR);
        $violations = $this->schema->violations($body, 'event.yaml#/EventBatch');
        if ([] !== $violations) {
            return Problem::of(ProblemType::Validation, ['violations' => $this->preciseViolations($body) ?: $violations]);
        }

        $latest = Clock::get()->now()->modify(self::MAX_AHEAD);
        $events = [];
        $violations = [];
        foreach ($body instanceof \stdClass && \is_array($body->events) ? $body->events : [] as $index => $event) {
            $event = (array) $event;
            $at = new \DateTimeImmutable((string) $event['at']);
            if ($at > $latest) {
                $violations[] = ['field' => \sprintf('events[%d].at', $index), 'message' => 'La date est dans le futur : l\'horloge de l\'appareil est sans doute fausse.'];
                continue;
            }
            $answered = isset($event['answered']) ? (int) $event['answered'] : null;
            $correct = isset($event['correct']) ? (int) $event['correct'] : null;
            if (null !== $answered && $correct > $answered) {
                $violations[] = ['field' => \sprintf('events[%d].correct', $index), 'message' => 'Pas plus de réponses justes que de réponses.'];
                continue;
            }
            $id = EventId::fromString((string) $event['id']);
            $events[] = 'mistake' === $event['type']
                ? EventInput::mistake($id, $at, (string) $event['pack'], (string) $event['exercise'], (string) $event['given'])
                : EventInput::session($id, $at, (string) $event['pack'], (string) $event['world'], (int) $event['seconds'], $answered, $correct);
        }
        if ([] !== $violations) {
            return Problem::of(ProblemType::Validation, ['violations' => $violations]);
        }

        $output = $this->commandBus->dispatch(new RecordEventsInput($key, $childId, $events));

        return new JsonResponse(['accepted' => $output->accepted, 'duplicates' => $output->duplicates, 'ignored' => $output->ignored], 202, ['Cache-Control' => 'no-store']);
    }

    /**
     * Le schéma d'un lot dit seulement « events[1] ne suit aucun des deux types » (oneOf) : chaque événement d'un type
     * connu est revérifié contre le schéma de son type, pour nommer le champ refusé (`events[1].seconds`).
     *
     * @return list<array{field: string, message: string}>
     */
    private function preciseViolations(mixed $body): array
    {
        $violations = [];
        foreach ($body instanceof \stdClass && \is_array($body->events ?? null) ? $body->events : [] as $index => $event) {
            $type = $event instanceof \stdClass ? ($event->type ?? null) : null;
            if (\in_array($type, ['mistake', 'session'], true)) {
                $schema = 'mistake' === $type ? 'event.yaml#/MistakeEvent' : 'event.yaml#/SessionEvent';
                array_push($violations, ...$this->schema->violations($event, $schema, \sprintf('events[%d]', $index)));
            }
        }

        return $violations;
    }
}
