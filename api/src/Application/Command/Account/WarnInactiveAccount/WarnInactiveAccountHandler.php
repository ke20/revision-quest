<?php

declare(strict_types=1);

namespace App\Application\Command\Account\WarnInactiveAccount;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Event\InactiveAccountWarned;
use App\Domain\Account\InactivityStep;
use Symfony\Component\Clock\Clock;

/**
 * Le compte est verrouillé puis relu : une connexion entre-temps annule l'avertissement.
 */
final readonly class WarnInactiveAccountHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private EventBus $events,
    ) {
    }

    public function __invoke(WarnInactiveAccountInput $input): WarnInactiveAccountOutput
    {
        $adult = $this->adults->lock($input->adultId);
        if (!$adult instanceof Adult || InactivityStep::Warn !== $adult->inactivityStep(Clock::get()->now())) {
            return new WarnInactiveAccountOutput(false);
        }
        $deletionAt = $adult->warnOfDeletion();
        $this->events->publish(new InactiveAccountWarned($adult->id()->value, $deletionAt->format(\DATE_ATOM), $adult->lastDeletionWarning()));

        return new WarnInactiveAccountOutput(true);
    }
}
