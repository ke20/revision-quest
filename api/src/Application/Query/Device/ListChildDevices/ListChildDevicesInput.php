<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListChildDevices;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements QueryInput<DevicesOutput>
 */
final readonly class ListChildDevicesInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
