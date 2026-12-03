<?php

declare(strict_types=1);

namespace App\Infrastructure\Console;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\DeleteExpiredChildren\DeleteExpiredChildrenInput;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;

/**
 * À lancer chaque jour (planification à l'étape 9) : supprime les enfants dont la suppression demandée n'a pas reçu
 * d'opposition dans le délai.
 */
#[AsCommand(name: 'app:children:delete-expired', description: 'Supprime les enfants dont la suppression demandée a dépassé le délai d\'opposition')]
final readonly class DeleteExpiredChildrenCommand
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    public function __invoke(SymfonyStyle $io): int
    {
        $output = $this->commandBus->dispatch(new DeleteExpiredChildrenInput());
        $io->success(\sprintf('%d enfant(s) supprimé(s).', $output->deleted));

        return Command::SUCCESS;
    }
}
