<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Event\ClassroomDeleted;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient les parents des élèves qu'une classe a été supprimée (l'enseignant lui-même, s'il est parent d'un élève, le
 * sait déjà). Un enfant supprimé entre-temps (avec le compte de l'enseignant, son seul parent) est passé.
 */
final readonly class NotifyGuardiansOfDeletedClassroomHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(ClassroomDeleted $event): void
    {
        $teacherId = AdultId::fromString($event->teacherId);
        foreach ($event->childIds as $childId) {
            $child = $this->children->find(ChildId::fromString($childId));
            if (!$child instanceof Child) {
                continue;
            }
            foreach ($child->otherGuardians($teacherId) as $adult) {
                $this->notifier->classroomDeleted($adult->email(), $child->pseudo(), $event->classroomName, $event->teacherHint);
            }
        }
    }
}
