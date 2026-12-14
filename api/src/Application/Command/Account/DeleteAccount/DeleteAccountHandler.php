<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteAccount;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ClassroomDeleted;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\ChildDeletionCancelled;

/**
 * Supprime le compte. Un enfant dont cet adulte était le seul parent est supprimé avec lui ; un enfant qui a un autre
 * parent reste, sans cet adulte. Supprimer un enfant supprime ses liens avec les appareils, sa carte et ses codes (clés
 * étrangères en cascade). Sa demande de suppression en cours sur un enfant gardé tombe : les autres parents en sont
 * prévenus. Ses classes (enseignant) sont supprimées : les parents de leurs élèves en sont prévenus. Les enfants
 * sont verrouillés avant les classes, comme dans un rattachement.
 */
final readonly class DeleteAccountHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private EventBus $events,
    ) {
    }

    public function __invoke(DeleteAccountInput $input): DeleteAccountOutput
    {
        $adult = $this->adults->get($input->adultId);

        $deleted = [];
        $kept = [];
        foreach ($this->children->lockByGuardian($adult->id()) as $child) {
            if ($child->isOnlyGuardian($adult->id())) {
                $this->children->remove($child);
                $deleted[] = $child->id()->value;
                continue;
            }
            $myRequest = true === $child->pendingDeletion()?->requestedBy->equals($adult->id());
            $child->removeGuardian($adult->id());
            $kept[] = $child->id()->value;
            if ($myRequest) {
                $this->events->publish(new ChildDeletionCancelled($child->id()->value, $adult->id()->value));
            }
        }
        foreach ($this->classrooms->lockByTeacher($adult->id()) as $classroom) {
            $this->events->publish(ClassroomDeleted::of($classroom));
            $this->classrooms->remove($classroom);
        }
        $this->adults->remove($adult);

        return new DeleteAccountOutput(deletedChildren: $deleted, keptChildren: $kept);
    }
}
