<?php

declare(strict_types=1);

namespace App\Infrastructure\Console;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Family\DeleteExpiredChild\DeleteExpiredChildInput;
use App\Application\Query\Family\ListDueChildDeletions\ListDueChildDeletionsInput;
use App\Domain\Family\ChildId;
use Doctrine\Persistence\ManagerRegistry;
use Psr\Log\LoggerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;

/**
 * Planifiée chaque nuit (MaintenanceSchedule) : supprime les enfants dont la suppression demandée n'a pas reçu
 * d'opposition dans le délai, une transaction par enfant. Un échec est journalisé et n'arrête pas les autres.
 */
#[AsCommand(name: 'app:children:delete-expired', description: 'Supprime les enfants dont la suppression demandée a dépassé le délai d\'opposition')]
final readonly class DeleteExpiredChildrenCommand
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
        $deleted = 0;
        $failed = 0;
        foreach ($this->queryBus->ask(new ListDueChildDeletionsInput())->childIds as $childId) {
            try {
                if ($this->commandBus->dispatch(new DeleteExpiredChildInput(ChildId::fromString($childId)))->deleted) {
                    ++$deleted;
                    $this->logger->info('Enfant supprimé après le délai d\'opposition.', ['child' => $childId]);
                }
            } catch (\Throwable $e) {
                ++$failed;
                // une erreur à l'écriture ferme l'EntityManager : un neuf pour les suivants
                $this->doctrine->resetManager();
                $this->logger->error('Suppression d\'un enfant échouée.', ['child' => $childId, 'exception' => $e]);
            }
        }
        $io->success(\sprintf('%d enfant(s) supprimé(s), %d échec(s).', $deleted, $failed));

        return 0 === $failed ? Command::SUCCESS : Command::FAILURE;
    }
}
