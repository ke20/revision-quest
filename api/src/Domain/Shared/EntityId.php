<?php

declare(strict_types=1);

namespace App\Domain\Shared;

use Symfony\Component\Uid\Uuid;
use Symfony\Component\Uid\UuidV4;

/**
 * L'identifiant d'une entité : un UUID v4 (aléatoire, il ne révèle pas sa date de création). Chaque entité a sa
 * classe d'id, pour qu'on ne confonde pas l'id d'un adulte avec celui d'un enfant.
 */
abstract readonly class EntityId implements \Stringable
{
    final protected function __construct(
        public string $value,
    ) {
    }

    public static function generate(): static
    {
        return new static(Uuid::v4()->toRfc4122());
    }

    /**
     * @throws \InvalidArgumentException si ce n'est pas un UUID v4
     */
    public static function fromString(string $value): static
    {
        $uuid = Uuid::isValid($value) ? Uuid::fromString($value) : null;
        if (!$uuid instanceof UuidV4) {
            throw new \InvalidArgumentException(\sprintf('"%s" is not a UUID v4.', $value));
        }

        return new static($uuid->toRfc4122());
    }

    public function equals(self $other): bool
    {
        return $other instanceof static && $this->value === $other->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
