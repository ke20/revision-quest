<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un enfant rattaché à une classe par un parent, sous le nom que voit l'enseignant ; la date de rattachement est la
 * date de création de la ligne. Seule Classroom crée et retire ses élèves ; un départ supprime la ligne.
 *
 * Sur les postes de la classe, l'élève ouvre sa partie par la liste de la classe et son code : après
 * MAX_PIN_ATTEMPTS codes faux de suite, il est bloqué sur ces postes jusqu'à un nouveau code (choisi avec
 * l'enseignant ou un parent).
 */
#[ORM\Entity]
#[ORM\Table(name: 'classroom_child')]
#[ORM\UniqueConstraint(name: 'uniq_classroom_child_name', columns: ['classroom_id', 'name_key'])]
#[ORM\HasLifecycleCallbacks]
class ClassroomChild
{
    use TimestampsTrait;

    /** Codes faux de suite sur les postes de la classe avant que l'élève y soit bloqué. */
    public const int MAX_PIN_ATTEMPTS = 5;

    /** Codes faux de suite sur les postes de la classe (remis à zéro par un code juste ou un nouveau code). */
    #[ORM\Column(options: ['default' => 0])]
    private int $pinFailures = 0;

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

    /**
     * Bloqué sur les postes de la classe : il n'y ouvre plus sa partie avant un nouveau code.
     */
    public function isBlocked(): bool
    {
        return $this->pinFailures >= self::MAX_PIN_ATTEMPTS;
    }

    /**
     * Un code faux sur un poste de la classe : les essais qui restent (0 : l'élève est maintenant bloqué).
     */
    public function recordWrongPin(): int
    {
        $this->pinFailures = min(self::MAX_PIN_ATTEMPTS, $this->pinFailures + 1);

        return self::MAX_PIN_ATTEMPTS - $this->pinFailures;
    }

    /**
     * Un code juste, ou un nouveau code : les essais repartent de zéro, l'élève est débloqué.
     */
    public function resetPinFailures(): void
    {
        $this->pinFailures = 0;
    }
}
