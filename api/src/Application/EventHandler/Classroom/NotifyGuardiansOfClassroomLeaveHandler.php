<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Event\ChildLeftClassroom;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient les autres parents qu'un parent a retiré l'enfant d'une classe.
 */
final readonly class NotifyGuardiansOfClassroomLeaveHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(ChildLeftClassroom $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->otherGuardians(AdultId::fromString($event->adultId)) as $adult) {
            $this->notifier->childLeft($adult->email(), $child->pseudo(), $event->adultHint, $event->classroomName, $event->teacherHint);
        }
    }
}
