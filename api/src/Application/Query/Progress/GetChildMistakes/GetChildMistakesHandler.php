<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildMistakes;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Les erreurs d'un chapitre pour l'un des parents de l'enfant, par pages comme celles du suivi.
 */
final readonly class GetChildMistakesHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetChildMistakesInput $input): GetChildMistakesOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $since = null === $input->days ? null : PlayPeriod::since($input->days, Clock::get()->now());

        return new GetChildMistakesOutput(array_map(
            EventOutput::of(...),
            $this->events->findMistakes($child->id(), $input->before, GetChildProgressHandler::MISTAKES, $input->pack, $since),
        ));
    }
}
