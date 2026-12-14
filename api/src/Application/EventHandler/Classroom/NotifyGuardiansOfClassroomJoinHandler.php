<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Event\ChildJoinedClassroom;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient les autres parents qu'un enseignant voit maintenant la progression de l'enfant.
 */
final readonly class NotifyGuardiansOfClassroomJoinHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(ChildJoinedClassroom $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        $subjects = null === $event->subjects ? null : array_map(Subject::from(...), $event->subjects);
        foreach ($child->otherGuardians(AdultId::fromString($event->adultId)) as $adult) {
            $this->notifier->childJoined($adult->email(), $child->pseudo(), $event->adultHint, $event->classroomName, $event->teacherHint, $subjects);
        }
    }
}
