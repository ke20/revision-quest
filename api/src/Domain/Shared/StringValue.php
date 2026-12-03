<?php

declare(strict_types=1);

namespace App\Domain\Shared;

/**
 * Un objet valeur construit depuis une chaîne, qui refuse une valeur invalide.
 */
interface StringValue
{
    /**
     * @throws \InvalidArgumentException avec un message en français, montré à l'utilisateur
     */
    public static function fromString(string $value): self;
}
