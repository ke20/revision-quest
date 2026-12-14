<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un enfant rattaché à une classe par un parent, sous le nom que voit l'enseignant ; la date de rattachement est la
 * date de création de la ligne. Seule Classroom crée et retire ses élèves ; un départ supprime la ligne.
 */
#[ORM\Entity]
#[ORM\Table(name: 'classroom_child')]
#[ORM\UniqueConstraint(name: 'uniq_classroom_child_name', columns: ['classroom_id', 'name_key'])]
#[ORM\HasLifecycleCallbacks]
class ClassroomChild
{
    use TimestampsTrait;

    /** La forme comparée du nom (DisplayName::key()), unique dans la classe. */
    #[ORM\Column(length: DisplayName::KEY_MAX_LENGTH)]
    private string $nameKey;

    /**
     * @internal par Classroom::addChild()
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'children')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Classroom $classroom,
        // l'enfant supprimé, ses rattachements partent avec lui
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Column(type: 'display_name', length: DisplayName::MAX_LENGTH)]
        private DisplayName $displayName,
    ) {
        $this->nameKey = $displayName->key();
        $this->stampCreation();
    }

    public function classroom(): Classroom
    {
        return $this->classroom;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function displayName(): DisplayName
    {
        return $this->displayName;
    }

    public function nameKey(): string
    {
        return $this->nameKey;
    }

    public function joinedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }
}
