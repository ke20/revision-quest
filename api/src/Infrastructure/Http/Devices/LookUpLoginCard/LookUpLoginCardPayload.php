<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\LookUpLoginCard;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La carte de l'enfant : secret du QR code ou code court tapé.
 */
final readonly class LookUpLoginCardPayload
{
    public function __construct(
        #[Assert\Regex('/^(?:[A-Za-z0-9_-]{32,64}|[A-HJ-NP-Za-hj-np-z2-9]{4}[ -]?[A-HJ-NP-Za-hj-np-z2-9]{4})\z/', message: 'Ce n\'est pas une carte de connexion.')]
        public string $card,
    ) {
    }
}
