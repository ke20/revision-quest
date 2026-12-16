<?php

declare(strict_types=1);

namespace App\Infrastructure\Console;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Account\DeleteInactiveAccount\DeleteInactiveAccountInput;
use App\Application\Command\Account\WarnInactiveAccount\WarnInactiveAccountInput;
use App\Application\Query\Account\ListInactiveAccounts\ListInactiveAccountsInput;
use App\Domain\Account\AdultId;
use Doctrine\Persistence\ManagerRegistry;
use Psr\Log\LoggerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;

/**
 * Planifiée chaque nuit (MaintenanceSchedule) : avertit les comptes sans connexion depuis près de 2 ans (30 jours puis
 * 7 jours avant), puis supprime ceux qui ont reçu les deux avertissements. Une transaction par compte ; un échec est
 * journalisé et n'arrête pas les autres.
 */
#[AsCommand(name: 'app:accounts:delete-inactive', description: 'Avertit puis supprime les comptes sans connexion depuis 2 ans')]
final readonly class DeleteInactiveAccountsCommand
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private LoggerInterface $logger,
        private ManagerRegistry $doctrine,
    ) {
    }

    public function __invoke(SymfonyStyle $io): int
    {
        $accounts = $this->queryBus->ask(new ListInactiveAccountsInput());
        $warned = 0;
        $deleted = 0;
        $failed = 0;
        foreach ($accounts->toWarn as $adultId) {
            try {
                $warned += (int) $this->commandBus->dispatch(new WarnInactiveAccountInput(AdultId::fromString($adultId)))->warned;
            } catch (\Throwable $e) {
                ++$failed;
                // une erreur à l'écriture ferme l'EntityManager : un neuf pour les suivants
                $this->doctrine->resetManager();
                $this->logger->error('Avertissement d\'un compte inactif échoué.', ['adult' => $adultId, 'exception' => $e]);
            }
        }
        foreach ($accounts->toDelete as $adultId) {
            try {
                if ($this->commandBus->dispatch(new DeleteInactiveAccountInput(AdultId::fromString($adultId)))->deleted) {
                    ++$deleted;
                    $this->logger->info('Compte inactif supprimé.', ['adult' => $adultId]);
                }
            } catch (\Throwable $e) {
                ++$failed;
                // une erreur à l'écriture ferme l'EntityManager : un neuf pour les suivants
                $this->doctrine->resetManager();
                $this->logger->error('Suppression d\'un compte inactif échouée.', ['adult' => $adultId, 'exception' => $e]);
            }
        }
        $io->success(\sprintf('%d compte(s) averti(s), %d supprimé(s), %d échec(s).', $warned, $deleted, $failed));

        return 0 === $failed ? Command::SUCCESS : Command::FAILURE;
    }
}
