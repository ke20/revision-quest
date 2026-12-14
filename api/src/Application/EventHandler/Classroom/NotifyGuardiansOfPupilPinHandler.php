<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Classroom;

use App\Application\Bus\EventHandler;
use App\Application\Port\ClassroomNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Event\PupilPinChanged;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient les parents que l'enseignant a choisi un nouveau code avec l'enfant (le même à la maison).
 */
final readonly class NotifyGuardiansOfPupilPinHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomNotifier $notifier,
    ) {
    }

    public function __invoke(PupilPinChanged $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->otherGuardians(AdultId::fromString($event->teacherId)) as $adult) {
            $this->notifier->pupilPinChanged($adult->email(), $child->pseudo(), $event->classroomName, $event->teacherHint);
        }
    }
}
