<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Port\PinHasher;
use App\Domain\Family\Child;
use App\Domain\Family\ChildPin;
use App\Domain\Family\Exception\InvalidPinException;
use App\Domain\Family\Exception\PinNotSetException;

/**
 * Vérifie le code d'un enfant, tel que tapé. Un code mal formé pour son type compte comme un code faux (même réponse).
 */
final readonly class ChildPinVerifier
{
    public function __construct(
        private PinHasher $pins,
    ) {
    }

    /**
     * @throws PinNotSetException l'enfant n'a pas de code (un parent le lui fait choisir)
     */
    public function matches(Child $child, string $pin): bool
    {
        $pinHash = $child->pinHash() ?? throw PinNotSetException::for($child->id());
        try {
            return $this->pins->verify($pinHash, ChildPin::fromString($pin, $child->pinKind())->value);
        } catch (InvalidPinException) {
            return false;
        }
    }
}
