<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteInactiveAccount;

use App\Application\Bus\CommandHandler;
use App\Application\Service\AccountDeleter;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\InactivityStep;
use Symfony\Component\Clock\Clock;

/**
 * Le compte est verrouillé puis relu : une connexion entre-temps le garde. La suppression est celle d'AccountDeleter.
 */
final readonly class DeleteInactiveAccountHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private AccountDeleter $deleter,
    ) {
    }

    public function __invoke(DeleteInactiveAccountInput $input): DeleteInactiveAccountOutput
    {
        $adult = $this->adults->lock($input->adultId);
        if (!$adult instanceof Adult || InactivityStep::Delete !== $adult->inactivityStep(Clock::get()->now())) {
            return new DeleteInactiveAccountOutput(false);
        }
        $this->deleter->delete($adult);

        return new DeleteInactiveAccountOutput(true);
    }
}
