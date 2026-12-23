<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Bus\EventBus;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ClassroomDeleted;
use App\Domain\Course\CourseOrigin;
use App\Domain\Course\CourseRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\ChildDeletionCancelled;

/**
 * Supprime un compte, à sa demande ou après INACTIVE_FOR sans connexion. Un enfant dont cet adulte était le seul
 * parent est supprimé avec lui ; un enfant qui a un autre parent reste, sans cet adulte. Supprimer un enfant supprime
 * ses liens avec les appareils, sa carte et ses codes (clés étrangères en cascade). Sa demande de suppression en cours
 * sur un enfant gardé tombe : les autres parents en sont prévenus. Ses classes (enseignant) sont supprimées : les
 * parents de leurs élèves en sont prévenus. Les enfants sont verrouillés avant les classes, comme dans un rattachement.
 * Ses chapitres d'enseignant sont supprimés ; ses chapitres de parent restent aux autres parents de leurs destinataires
 * (sans auteur), sinon ils sont supprimés.
 */
final readonly class AccountDeleter
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private CourseRepository $courses,
        private EventBus $events,
    ) {
    }

    /**
     * @return array{deleted: list<string>, kept: list<string>} les ids des enfants supprimés et des enfants gardés
     */
    public function delete(Adult $adult): array
    {
        $deleted = [];
        $kept = [];
        $children = $this->children->lockByGuardian($adult->id());
        foreach ($this->courses->findByAuthor($adult->id()) as $course) {
            $shared = CourseOrigin::Family === $course->origin() && [] !== array_filter(
                $course->children(),
                static fn (Child $child): bool => [] !== $child->otherGuardians($adult->id()),
            );
            if ($shared) {
                $course->forgetAuthor();
            } else {
                $this->courses->remove($course);
            }
        }
        foreach ($children as $child) {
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

        return ['deleted' => $deleted, 'kept' => $kept];
    }
}
