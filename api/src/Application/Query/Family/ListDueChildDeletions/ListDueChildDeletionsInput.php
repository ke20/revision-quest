<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListDueChildDeletions;

use App\Application\Bus\QueryInput;

/**
 * Les enfants dont la demande de suppression a dépassé le délai d'opposition.
 *
 * @implements QueryInput<DueChildDeletionsOutput>
 */
final readonly class ListDueChildDeletionsInput implements QueryInput
{
}
