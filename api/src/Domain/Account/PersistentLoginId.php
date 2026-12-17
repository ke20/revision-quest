<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Shared\EntityId;

/**
 * L'identifiant d'une connexion gardée sur un appareil (« Rester connecté 30 jours »).
 */
final readonly class PersistentLoginId extends EntityId
{
}
