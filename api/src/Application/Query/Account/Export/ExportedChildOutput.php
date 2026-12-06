<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;

/**
 * Un enfant suivi et ce qui s'y rattache (sa sauvegarde et ses événements : étapes 4c et 4d).
 */
final readonly class ExportedChildOutput implements Output
{
    /**
     * @param list<DeviceOutput> $devices les appareils reliés à l'enfant
     */
    public function __construct(
        public ChildOutput $child,
        public array $devices,
    ) {
    }
}
