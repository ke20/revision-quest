<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Progress\ChapterStatOutput;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PackStats;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Par chapitre, sur une période (PlayPeriod) : erreurs, réussite et temps de jeu ; et autant de jours avant elle, pour
 * la tendance. La période n'a pas de fin, comme le temps de jeu (GetChildActivity) : un appareil en avance y compte.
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
        if (null === $input->days) {
            $chapters = $this->events->statsByPack($child->id(), null, null);
            $before = null;
        } else {
            $since = PlayPeriod::since($input->days, Clock::get()->now());
            $chapters = $this->events->statsByPack($child->id(), $since, null);
            $before = $this->events->statsByPack($child->id(), PlayPeriod::before($input->days, $since), $since);
        }

        return new GetChildChapterStatsOutput(
            $input->days,
            array_values(array_map(static fn (PackStats $stats): ChapterStatOutput => ChapterStatOutput::of($stats, $before), $chapters)),
        );
    }
}
