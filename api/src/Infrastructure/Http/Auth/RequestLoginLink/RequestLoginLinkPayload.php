<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Auth\RequestLoginLink;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * L'adresse, et « Rester connecté 30 jours » (facultatif, false par défaut).
 */
final class RequestLoginLinkPayload
{
    public bool $rememberMe = false;

    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Email(mode: Assert\Email::VALIDATION_MODE_HTML5, normalizer: 'trim')]
        #[Assert\Length(max: 254)]
        public readonly string $email,
    ) {
    }
}
