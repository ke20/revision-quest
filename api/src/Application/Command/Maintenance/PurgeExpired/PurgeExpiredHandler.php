<?php

declare(strict_types=1);

namespace App\Application\Command\Maintenance\PurgeExpired;

use App\Application\Bus\CommandHandler;
use App\Application\Port\FailedMessageStore;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Account\PersistentLogin;
use App\Domain\Account\PersistentLoginRepository;
use App\Domain\Device\ClassPostCodeRepository;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\PairingCodeRepository;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\InvitationRepository;
use Symfony\Component\Clock\Clock;

/**
 * Chaque suppression est une seule requête. Un profil retiré d'un poste partagé se relie de nouveau (carte de
 * l'enfant ou code d'un parent) ; un appareil vide attend un jour (une liaison en cours n'est pas coupée).
 */
final readonly class PurgeExpiredHandler implements CommandHandler
{
    /** Un enfant relié à un poste partagé (sans sa classe) et pas revenu depuis. */
    public const string SHARED_PROFILE_UNUSED = '-30 days';

    /** Un appareil sans enfant ni classe, inchangé depuis. */
    public const string EMPTY_DEVICE_UNTOUCHED = '-1 day';

    /** Un message que le worker n'a pas pu traiter (il porte des adresses, des pseudos), arrivé dans la file avant. */
    public const string FAILED_MESSAGE_KEPT = '-30 days';

    public function __construct(
        private InvitationRepository $invitations,
        private PairingCodeRepository $pairingCodes,
        private ClassPostCodeRepository $classPostCodes,
        private DeviceRepository $devices,
        private ChildRepository $children,
        private FailedMessageStore $failedMessages,
        private PersistentLoginRepository $persistentLogins,
        private AssistantTokenRepository $assistantTokens,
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
            persistentLogins: $this->persistentLogins->removeUnusedSince($now->sub(new \DateInterval(PersistentLogin::LIFETIME))),
            failedMessages: $this->failedMessages->removeOlderThan($now->modify(self::FAILED_MESSAGE_KEPT)),
            assistantTokens: $this->assistantTokens->removeExpired($now),
        );
    }
}
