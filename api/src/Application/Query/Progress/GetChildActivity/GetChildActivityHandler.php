<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildActivity;

use App\Application\Bus\QueryHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use Symfony\Component\Clock\Clock;

/**
 * Le temps de jeu par jour sur une période : les $days derniers jours à Paris, aujourd'hui compris (7 jours =
 * aujourd'hui et les 6 d'avant), ou tout l'historique.
 */
final readonly class GetChildActivityHandler implements QueryHandler
{
    /** Les jours se comptent à Paris. */
    private const string TIME_ZONE = 'Europe/Paris';

    public function __construct(
        private ChildRepository $children,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetChildActivityInput $input): GetChildActivityOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $since = null === $input->days ? null : Clock::get()->now()->setTimezone(new \DateTimeZone(self::TIME_ZONE))
            ->setTime(0, 0)->modify(\sprintf('-%d days', $input->days - 1));

        return new GetChildActivityOutput($this->events->playTimeSince($child->id(), $since));
    }
}
