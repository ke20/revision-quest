<?php

declare(strict_types=1);

namespace App\Application\Command\Progress\RecordEvents;

use App\Application\Bus\CommandHandler;
use App\Application\Service\DeviceLocator;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\EventType;

/**
 * Enregistre les erreurs et les sessions d'un enfant relié à cet appareil, et déverrouillé si son code est demandé
 * (la file d'un enfant verrouillé attend). Un événement déjà reçu (même id) est ignoré : un envoi rejoué ne crée pas
 * de doublon.
 */
final readonly class RecordEventsHandler implements CommandHandler
{
    /** Un événement plus ancien que la création de l'enfant, moins ce délai : horloge de l'appareil fausse. */
    public const string BEFORE_CHILD = '-1 day';

    public function __construct(
        private DeviceLocator $locator,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(RecordEventsInput $input): RecordEventsOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $device->assertUnlocked($input->childId);
        $child = $device->linkOf($input->childId)->child();

        // un événement daté de plus d'un jour avant l'enfant vient d'une horloge fausse : il n'est pas gardé, ce qui borne
        // aussi le nombre de jours des statistiques
        $earliest = $child->createdAt()->modify(self::BEFORE_CHILD);
        $ignored = 0;
        // un id répété dans le même lot ne compte qu'une fois
        $unique = [];
        foreach ($input->events as $event) {
            if ($event->occurredAt < $earliest) {
                ++$ignored;
                continue;
            }
            $unique[$event->id->value] ??= EventType::Mistake === $event->type
                ? ChildEvent::mistake($event->id, $child, $event->occurredAt, $event->pack, (string) $event->exercise, (string) $event->given)
                : ChildEvent::session($event->id, $child, $event->occurredAt, $event->pack, (string) $event->world, (int) $event->seconds, $event->answered, $event->correct);
        }
        $accepted = $this->events->addNew(array_values($unique));

        return new RecordEventsOutput($accepted, \count($input->events) - $ignored - $accepted, $ignored);
    }
}
