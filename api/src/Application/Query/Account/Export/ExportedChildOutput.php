<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Sync\SaveOutput;

/**
 * Un enfant suivi et ce qui s'y rattache (ses événements : étape 4d).
 */
final readonly class ExportedChildOutput implements Output
{
    /**
     * @param list<DeviceOutput> $devices les appareils reliés à l'enfant
     * @param SaveOutput|null $save sa sauvegarde (null s'il n'a encore rien écrit)
     */
    public function __construct(
        public ChildOutput $child,
        public array $devices,
        public ?SaveOutput $save,
    ) {
    }
}
