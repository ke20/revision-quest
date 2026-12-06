<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\PairDevice;

use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

/**
 * Le code d'un parent OU la carte de l'enfant (secret du QR code ou code court) et son code ; le nom et le mode (poste
 * partagé) d'un appareil pas encore relié. Un champ absent reste non initialisé ; null refusé (400).
 */
final class PairDevicePayload
{
    #[Assert\Regex('/^[A-HJ-NP-Za-hj-np-z2-9]{4}[ -]?[A-HJ-NP-Za-hj-np-z2-9]{4}\z/', message: 'Le code fait 8 caractères : lettres et chiffres, sans 0, O, 1 ni I.')]
    public string $pairingCode;

    #[Assert\Regex('/^(?:[A-Za-z0-9_-]{32,64}|[A-HJ-NP-Za-hj-np-z2-9]{4}[ -]?[A-HJ-NP-Za-hj-np-z2-9]{4})\z/', message: 'Ce n\'est pas une carte de connexion.')]
    public string $card;

    // absent : non initialisé, vu comme null par le validateur ; la règle carte + code est dans validateOneWay()
    #[Assert\NotBlank(allowNull: true)]
    #[Assert\Length(max: 40)]
    public string $pin;

    #[ValueObject(DeviceLabel::class)]
    public string $label;

    public bool $shared;

    #[Assert\Callback]
    public function validateOneWay(ExecutionContextInterface $context): void
    {
        if (isset($this->pairingCode) === isset($this->card)) {
            $context->buildViolation('Indiquez le code d\'un parent ou la carte de connexion, l\'un des deux.')->addViolation();
        }
        if (isset($this->card) !== isset($this->pin)) {
            $context->buildViolation('La carte de connexion va avec le code de l\'enfant, et seulement elle.')->atPath('pin')->addViolation();
        }
    }
}
