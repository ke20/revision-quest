<?php

declare(strict_types=1);

namespace App\Application\Query\Device\LookUpLoginCard;

use App\Application\Bus\Output;

/**
 * Le type du code de l'enfant de la carte (valeur de PinKind), rien d'autre de lui.
 */
final readonly class LookUpLoginCardOutput implements Output
{
    public function __construct(
        public string $pinKind,
    ) {
    }
}
