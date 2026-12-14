<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Classroom\Event\PupilBlocked;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient chaque parent que l'enfant est bloqué sur les postes de sa classe (codes faux de suite).
 */
final readonly class NotifyGuardiansOfBlockedPupilHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(PupilBlocked $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->guardians() as $guardian) {
            $this->notifier->pupilBlocked($guardian->adult()->email(), $child->pseudo(), $event->classroomName, $event->teacherHint);
        }
    }
}
