<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\QueryHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use Symfony\Component\Clock\Clock;

/**
 * Par chapitre, sur une période jusqu'à maintenant : erreurs, réussite et temps de jeu ; et la période d'avant, de même
 * durée, pour la tendance.
 */
final readonly class GetChildChapterStatsHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetChildChapterStatsInput $input): GetChildChapterStatsOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $now = Clock::get()->now();
        if (null === $input->days) {
            return new GetChildChapterStatsOutput(null, array_values($this->events->statsByPack($child->id(), null, $now)), null);
        }
        $since = $now->modify(\sprintf('-%d days', $input->days));

        return new GetChildChapterStatsOutput(
            $input->days,
            array_values($this->events->statsByPack($child->id(), $since, $now)),
            $this->events->statsByPack($child->id(), $since->modify(\sprintf('-%d days', $input->days)), $since),
        );
    }
}
