<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Event\ChildRemovedFromClassroom;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient les parents que l'enseignant a retiré l'enfant de sa classe (l'enseignant lui-même, s'il est parent de
 * l'enfant, le sait déjà).
 */
final readonly class NotifyGuardiansOfClassroomRemovalHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(ChildRemovedFromClassroom $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->otherGuardians(AdultId::fromString($event->teacherId)) as $adult) {
            $this->notifier->childRemoved($adult->email(), $child->pseudo(), $event->classroomName, $event->teacherHint);
        }
    }
}
