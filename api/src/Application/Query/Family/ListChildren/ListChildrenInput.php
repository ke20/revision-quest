<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildren;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;

/**
 * @implements QueryInput<ChildrenOutput>
 */
final readonly class ListChildrenInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
