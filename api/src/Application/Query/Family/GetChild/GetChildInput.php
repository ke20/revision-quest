<?php

declare(strict_types=1);

namespace App\Application\Query\Family\GetChild;

use App\Application\Bus\QueryInput;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements QueryInput<ChildOutput>
 */
final readonly class GetChildInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
