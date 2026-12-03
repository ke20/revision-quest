<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChildren;

use App\Application\Bus\CommandInput;

/**
 * Supprime les enfants dont la suppression demandée n'a pas reçu d'opposition dans le délai.
 *
 * @implements CommandInput<DeleteExpiredChildrenOutput>
 */
final readonly class DeleteExpiredChildrenInput implements CommandInput
{
}
