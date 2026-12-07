<?php

declare(strict_types=1);

namespace App\Application\Query\Sync\GetSave;

use App\Application\Bus\QueryInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * @implements QueryInput<GetSaveOutput>
 */
final readonly class GetSaveInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
    ) {
    }
}
