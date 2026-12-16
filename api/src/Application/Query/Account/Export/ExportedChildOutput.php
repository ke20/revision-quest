<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Grade\GradeBookOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Application\Query\Sync\SaveOutput;

/**
 * Un enfant suivi et ce qui s'y rattache.
 */
final readonly class ExportedChildOutput implements Output
{
    /**
     * @param list<DeviceOutput> $devices les appareils reliés à l'enfant
     * @param SaveOutput|null $save sa sauvegarde (null s'il n'a encore rien écrit)
     * @param list<WorldRecordOutput> $worlds l'historique par monde
     * @param list<EventOutput> $events ses erreurs et sessions, de la plus ancienne à la plus récente
     * @param list<GradeBookOutput> $gradeBooks ses notes, une année scolaire par élément, de la plus récente à la plus ancienne
     */
    public function __construct(
        public ChildOutput $child,
        public array $devices,
        public ?SaveOutput $save,
        public array $worlds,
        public array $events,
        public array $gradeBooks,
    ) {
    }
}
