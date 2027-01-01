<?php

declare(strict_types=1);

namespace App\Infrastructure\Console;

use App\Application\Bus\CommandBus;
use App\Application\Command\Maintenance\PurgeExpired\PurgeExpiredInput;
use Psr\Log\LoggerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;

/**
 * Planifiée chaque nuit (MaintenanceSchedule).
 */
#[AsCommand(name: 'app:purge-expired', description: 'Supprime les invitations et codes échus, les profils inutilisés des postes partagés, les appareils vides, les enfants sans parent, les connexions gardées sans reconnexion et les messages en échec depuis 30 jours')]
final readonly class PurgeExpiredCommand
{
    public function __construct(
        private CommandBus $commandBus,
        private LoggerInterface $logger,
    ) {
    }

    public function __invoke(SymfonyStyle $io): int
    {
        $output = $this->commandBus->dispatch(new PurgeExpiredInput());
        $this->logger->info('Données échues supprimées.', get_object_vars($output));
        $io->success(\sprintf(
            'Supprimés : %d invitation(s), %d code(s) de liaison, %d code(s) de poste, %d profil(s) de poste partagé, %d appareil(s) vide(s), %d enfant(s) sans parent, %d connexion(s) gardée(s), %d message(s) en échec, %d jeton(s) d\'assistant expiré(s).',
            $output->invitations,
            $output->pairingCodes,
            $output->classPostCodes,
            $output->sharedProfiles,
            $output->devices,
            $output->orphanChildren,
            $output->persistentLogins,
            $output->failedMessages,
            $output->assistantTokens,
        ));

        return Command::SUCCESS;
    }
}
