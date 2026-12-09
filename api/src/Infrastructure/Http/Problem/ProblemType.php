<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Problem;

use App\Domain\Device\DeviceChild;
use App\Domain\Family\Child;

/**
 * Les types d'erreur propres à l'API (membre `type` d'un Problem Details), décrits dans le contrat oas/.
 */
enum ProblemType: string
{
    case Validation = '/problems/validation';
    case PrivacyNotAccepted = '/problems/privacy-not-accepted';
    case LastGuardian = '/problems/last-guardian';
    case WrongPin = '/problems/wrong-pin';
    case PinNotSet = '/problems/pin-not-set';
    case SaveConflict = '/problems/save-conflict';
    case TooManyChildren = '/problems/too-many-children';

    public function status(): int
    {
        return match ($this) {
            self::Validation => 400,
            self::PrivacyNotAccepted, self::WrongPin => 403,
            self::LastGuardian, self::PinNotSet, self::SaveConflict, self::TooManyChildren => 409,
        };
    }

    public function title(): string
    {
        return match ($this) {
            self::Validation => Problem::title(400),
            self::PrivacyNotAccepted => 'Politique de confidentialité à accepter.',
            self::LastGuardian => 'Vous êtes le seul parent rattaché.',
            self::WrongPin => 'Code faux.',
            self::PinNotSet => 'Pas encore de code.',
            self::SaveConflict => 'La sauvegarde a changé sur un autre appareil.',
            self::TooManyChildren => 'Trop de profils d\'enfants.',
        };
    }

    public function detail(): ?string
    {
        return match ($this) {
            self::Validation => null,
            self::PrivacyNotAccepted => 'Acceptez d\'abord la politique de confidentialité pour suivre un enfant.',
            self::LastGuardian => 'Le dernier parent ne peut pas se retirer : supprimez le profil de l\'enfant à la place.',
            self::WrongPin => \sprintf('Après %d codes faux de suite, le profil est retiré de l\'appareil (ou la carte désactivée).', DeviceChild::MAX_PIN_ATTEMPTS),
            self::PinNotSet => 'Un parent fait d\'abord choisir son code à l\'enfant.',
            self::SaveConflict => 'Fusionner la copie actuelle (current) avec la sienne, puis la renvoyer.',
            self::TooManyChildren => \sprintf('Un adulte suit au plus %d enfants.', Child::MAX_PER_GUARDIAN),
        };
    }
}
