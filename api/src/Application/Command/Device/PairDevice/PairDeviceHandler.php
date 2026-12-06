<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PairDevice;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Application\Port\SecretHasher;
use App\Application\Service\ChildPinVerifier;
use App\Application\Service\DeviceLocator;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\Event\LoginCardDisabled;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\LoginCard;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Device\PairingCode;
use App\Domain\Device\PairingCodeRepository;
use App\Domain\Device\Secret;
use App\Domain\Family\Child;
use Symfony\Component\Clock\Clock;

/**
 * Relie un appareil à un enfant, avec le code d'un parent (une fois), ou la carte de l'enfant et son code (une carte
 * perdue ne suffit pas). Après LoginCard::MAX_PIN_ATTEMPTS codes faux de suite, la carte est désactivée et les parents
 * prévenus (LoginCardDisabled).
 *
 * Un appareil qui a déjà une clé valable la garde et ajoute cet enfant : la fratrie sur un appareil familial, n'importe
 * qui sur un poste partagé. Sinon un nouvel appareil naît, avec une nouvelle clé ; un appareil familial d'une autre
 * famille est alors supprimé (sa clé est remplacée dans ce navigateur, nul ne l'a plus).
 */
final readonly class PairDeviceHandler implements CommandHandler
{
    public function __construct(
        private PairingCodeRepository $pairingCodes,
        private LoginCardRepository $cards,
        private DeviceRepository $devices,
        private DeviceLocator $locator,
        private SecretHasher $hasher,
        private ChildPinVerifier $pins,
        private EventBus $events,
    ) {
    }

    public function __invoke(PairDeviceInput $input): PairDeviceOutput
    {
        if (null !== $input->card) {
            $card = $this->cards->findByHash($this->hasher->hash(Secret::normalizeCard($input->card))) ?? throw PairingNotFoundException::create();
            if (!$this->pins->matches($card->child(), (string) $input->pin)) {
                return PairDeviceOutput::wrongPin($this->wrongPin($card));
            }
            $card->recordSuccess();
            $child = $card->child();
        } else {
            $child = $this->childOfPairingCode((string) $input->pairingCode);
        }

        return PairDeviceOutput::paired($this->link($child, $input));
    }

    /**
     * @throws PairingNotFoundException inconnu, expiré ou déjà utilisé
     */
    private function childOfPairingCode(string $pairingCode): Child
    {
        $code = $this->pairingCodes->findByHash($this->hasher->hash(Secret::normalizeCode($pairingCode)));
        if (!$code instanceof PairingCode || $code->isExpired()) {
            throw PairingNotFoundException::create();
        }
        $this->pairingCodes->remove($code);

        return $code->child();
    }

    /**
     * Compte l'essai ; au dernier, la carte est désactivée et ses parents seront prévenus.
     */
    private function wrongPin(LoginCard $card): int
    {
        $attemptsLeft = $card->recordFailedPinAttempt();
        if (0 === $attemptsLeft) {
            $this->cards->remove($card);
            $this->events->publish(new LoginCardDisabled($card->child()->id()->value));
        }

        return $attemptsLeft;
    }

    private function link(Child $child, PairDeviceInput $input): PairedDeviceOutput
    {
        $key = $input->deviceKey;
        $device = $this->locator->find($key);
        if ($device instanceof Device && !$device->accepts($child)) {
            $this->devices->remove($device);
            $device = null;
        }
        if (!$key instanceof DeviceKey || !$device instanceof Device) {
            $key = DeviceKey::generate();
            $device = Device::register($this->hasher->hash($key->value), $input->label ?? DeviceLabel::byDefault(Clock::get()->now()), $input->shared);
            $this->devices->add($device);
        }
        $device->link($child);

        return new PairedDeviceOutput($device->id(), $key, $device->isShared(), $child->id());
    }
}
