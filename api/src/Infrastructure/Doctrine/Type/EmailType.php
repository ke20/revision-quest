<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Shared\Email;

/**
 * Email en colonne texte. Nom à utiliser dans les attributs du domaine : 'email'.
 *
 * @extends StringValueType<Email>
 */
final class EmailType extends StringValueType
{
    protected function fromDatabase(string $value): Email
    {
        return Email::fromDatabase($value);
    }
}
