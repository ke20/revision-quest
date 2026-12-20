<?php

declare(strict_types=1);

namespace App\Application\Query\Device\LookUpLoginCard;

use App\Application\Bus\QueryInput;

/**
 * La carte telle que reçue : secret du QR code ou code court tapé.
 *
 * @implements QueryInput<LookUpLoginCardOutput>
 */
final readonly class LookUpLoginCardInput implements QueryInput
{
    public function __construct(
        public string $card,
    ) {
    }
}
