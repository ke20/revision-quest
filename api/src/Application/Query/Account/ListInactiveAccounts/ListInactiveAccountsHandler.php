<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListInactiveAccounts;

use App\Application\Bus\QueryHandler;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\InactivityStep;
use Symfony\Component\Clock\Clock;

final readonly class ListInactiveAccountsHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
    ) {
    }

    public function __invoke(ListInactiveAccountsInput $input): InactiveAccountsOutput
    {
        $now = Clock::get()->now();
        // le premier avertissement part au plus tôt DELETION_WARNINGS[0] avant INACTIVE_FOR ; trois jours de marge (les
        // mois n'ont pas la même longueur), Adult::inactivityStep() tranche
        $since = $now->sub(new \DateInterval(Adult::INACTIVE_FOR))->add(new \DateInterval(Adult::DELETION_WARNINGS[0]))->modify('+3 days');
        $toWarn = [];
        $toDelete = [];
        foreach ($this->adults->findLoggedInBefore($since) as $adult) {
            match ($adult->inactivityStep($now)) {
                InactivityStep::Warn => $toWarn[] = $adult->id()->value,
                InactivityStep::Delete => $toDelete[] = $adult->id()->value,
                InactivityStep::Nothing => null,
            };
        }

        return new InactiveAccountsOutput($toWarn, $toDelete);
    }
}
