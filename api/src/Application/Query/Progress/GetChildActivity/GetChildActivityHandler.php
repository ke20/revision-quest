<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildActivity;

use App\Application\Bus\QueryHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Le temps de jeu par jour sur une période (PlayPeriod), ou tout l'historique.
 */
final readonly class GetChildActivityHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetChildActivityInput $input): GetChildActivityOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $since = null === $input->days ? null : PlayPeriod::since($input->days, Clock::get()->now());

        return new GetChildActivityOutput($this->events->playTimeSince($child->id(), $since));
    }
}
