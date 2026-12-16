<?php

declare(strict_types=1);

namespace App\Application\Command\Maintenance\PurgeExpired;

use App\Application\Bus\CommandHandler;
use App\Domain\Device\ClassPostCodeRepository;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\PairingCodeRepository;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\InvitationRepository;
use Symfony\Component\Clock\Clock;

/**
 * Chaque suppression est une seule requête. Les profils retirés d'un poste partagé se relient de nouveau par la carte
 * de l'enfant ; un appareil vide attend un jour (une liaison en cours n'est pas coupée).
 */
final readonly class PurgeExpiredHandler implements CommandHandler
{
    /** Un enfant relié par sa carte à un poste partagé et pas revenu depuis. */
    public const string SHARED_PROFILE_UNUSED = '-30 days';

    /** Un appareil sans enfant ni classe, inchangé depuis. */
    public const string EMPTY_DEVICE_UNTOUCHED = '-1 day';

    public function __construct(
        private InvitationRepository $invitations,
        private PairingCodeRepository $pairingCodes,
        private ClassPostCodeRepository $classPostCodes,
        private DeviceRepository $devices,
        private ChildRepository $children,
    ) {
    }

    public function __invoke(PurgeExpiredInput $input): PurgeExpiredOutput
    {
        $now = Clock::get()->now();

        return new PurgeExpiredOutput(
            invitations: $this->invitations->removeExpired($now),
            pairingCodes: $this->pairingCodes->removeExpired($now),
            classPostCodes: $this->classPostCodes->removeExpired($now),
            sharedProfiles: $this->devices->removeUnusedSharedLinks($now->modify(self::SHARED_PROFILE_UNUSED)),
            devices: $this->devices->removeEmpty($now->modify(self::EMPTY_DEVICE_UNTOUCHED)),
            orphanChildren: $this->children->removeWithoutGuardian(),
        );
    }
}
