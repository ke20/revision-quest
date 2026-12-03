<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use App\Domain\Shared\StringValue;
use Symfony\Component\Validator\Constraint;

/**
 * Un champ valide pour un objet valeur du domaine : sa règle n'est écrite qu'une fois, dans fromString().
 */
#[\Attribute(\Attribute::TARGET_PROPERTY | \Attribute::TARGET_PARAMETER)]
final class ValueObject extends Constraint
{
    /**
     * @param class-string<StringValue> $class
     * @param list<string>|null $groups
     */
    public function __construct(
        public readonly string $class,
        ?array $groups = null,
        mixed $payload = null,
    ) {
        parent::__construct(null, $groups, $payload);
    }
}
