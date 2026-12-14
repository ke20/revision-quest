<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Shared\StringValue;

/**
 * Le rôle d'un compte, choisi à la première connexion : un parent suit ses enfants, un enseignant ses classes, jamais
 * les deux avec le même compte (un enseignant qui est aussi parent ouvre un second compte avec une autre adresse).
 */
enum Role: string implements StringValue
{
    /** Longueur de la colonne. */
    public const int MAX_LENGTH = 10;

    case Parent = 'parent';
    case Teacher = 'teacher';

    public static function fromString(string $value): self
    {
        return self::tryFrom($value) ?? throw new \InvalidArgumentException('Rôle inconnu : parent ou enseignant.');
    }
}
