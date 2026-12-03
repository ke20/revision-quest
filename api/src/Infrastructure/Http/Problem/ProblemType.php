<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Problem;

/**
 * Les types d'erreur propres à l'API (membre `type` d'un Problem Details), décrits dans le contrat oas/.
 */
enum ProblemType: string
{
    case Validation = '/problems/validation';
    case InvalidLoginLink = '/problems/invalid-login-link';
    case PrivacyNotAccepted = '/problems/privacy-not-accepted';
    case LastGuardian = '/problems/last-guardian';

    public function status(): int
    {
        return match ($this) {
            self::Validation, self::InvalidLoginLink => 400,
            self::PrivacyNotAccepted => 403,
            self::LastGuardian => 409,
        };
    }

    public function title(): string
    {
        return match ($this) {
            self::Validation => Problem::title(400),
            self::InvalidLoginLink => 'Ce lien de connexion ne marche plus.',
            self::PrivacyNotAccepted => 'Politique de confidentialité à accepter.',
            self::LastGuardian => 'Vous êtes le seul parent rattaché.',
        };
    }

    public function detail(): ?string
    {
        return match ($this) {
            self::Validation => null,
            self::InvalidLoginLink => 'Il a expiré ou a déjà servi. Demandez-en un nouveau.',
            self::PrivacyNotAccepted => 'Acceptez d\'abord la politique de confidentialité pour suivre un enfant.',
            self::LastGuardian => 'Le dernier parent ne peut pas se retirer : supprimez le profil de l\'enfant à la place.',
        };
    }
}
