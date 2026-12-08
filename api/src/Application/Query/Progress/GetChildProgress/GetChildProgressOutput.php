<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildProgress;

use App\Application\Bus\Output;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Application\Query\Sync\SaveOutput;

final readonly class GetChildProgressOutput implements Output
{
    /**
     * @param list<WorldRecordOutput> $worlds l'historique par monde
     * @param list<EventOutput> $mistakes les erreurs, de la plus récente à la plus ancienne
     * @param array<string, int> $playTime secondes par jour, du plus récent au plus ancien
     */
    public function __construct(
        public ChildOutput $child,
        public ?SaveOutput $save,
        public array $worlds,
        public array $mistakes,
        public array $playTime,
    ) {
    }
}
