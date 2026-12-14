<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Classroom\Exception\AlreadyInClassroomException;
use App\Domain\Classroom\Exception\ClassroomFullException;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\DisplayNameTakenException;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * La classe d'un enseignant (un compte enseignant). Les parents y rattachent un enfant tout de suite, avec le code
 * de la classe et le nom que verra l'enseignant ; l'enseignant ne voit que les matières de la classe, fixées à la
 * création (les élargir montrerait plus que ce que les parents ont accepté).
 */
#[ORM\Entity]
#[ORM\Table(name: 'classroom')]
#[ORM\UniqueConstraint(name: 'uniq_classroom_join_code', columns: ['join_code'])]
#[ORM\HasLifecycleCallbacks]
class Classroom
{
    use TimestampsTrait;

    /** Classes au plus par enseignant (un professeur de collège en a rarement plus de quinze). */
    public const int MAX_PER_TEACHER = 30;

    /** Élèves au plus par classe. */
    public const int MAX_CHILDREN = 40;

    /** Classes au plus par enfant (une par enseignant au collège ou au lycée). */
    public const int MAX_PER_CHILD = 10;

    #[ORM\Id]
    #[ORM\Column(type: 'classroom_id')]
    private ClassroomId $id;

    /**
     * Les matières de la classe (valeurs de Subject), null pour toutes.
     *
     * @var list<string>|null
     */
    #[ORM\Column(type: 'json', nullable: true)]
    private ?array $subjects;

    /** @var Collection<int, ClassroomChild> */
    #[ORM\OneToMany(targetEntity: ClassroomChild::class, mappedBy: 'classroom', cascade: ['persist', 'remove'], orphanRemoval: true)]
    #[ORM\OrderBy(['nameKey' => 'ASC'])]
    private Collection $children;

    /**
     * @param list<Subject>|null $subjects
     */
    private function __construct(
        // pas de suppression en cascade : un compte se supprime par DeleteAccount, qui prévient les parents des élèves
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false)]
        private Adult $teacher,
        #[ORM\Column(type: 'classroom_name', length: ClassroomName::MAX_LENGTH)]
        private ClassroomName $name,
        ?array $subjects,
        #[ORM\Column(type: 'join_code', length: JoinCode::LENGTH)]
        private JoinCode $joinCode,
    ) {
        $this->id = ClassroomId::generate();
        $this->subjects = null === $subjects ? null : array_values(array_unique(array_map(static fn (Subject $subject): string => $subject->value, $subjects)));
        $this->children = new ArrayCollection();
        $this->stampCreation();
    }

    /**
     * L'enseignant doit avoir accepté la politique de confidentialité (il verra la progression d'enfants) et avoir un
     * compte enseignant.
     *
     * @param list<Subject>|null $subjects null : toutes les matières
     *
     * @throws PrivacyNotAcceptedException
     * @throws WrongRoleException
     */
    public static function create(Adult $teacher, ClassroomName $name, ?array $subjects, JoinCode $joinCode): self
    {
        $teacher->requireRole(Role::Teacher);
        if ([] === $subjects) {
            throw new \InvalidArgumentException('A classroom has at least one subject, or null for all of them.');
        }

        return new self($teacher, $name, $subjects, $joinCode);
    }

    public function rename(ClassroomName $name): void
    {
        // même valeur : on garde l'objet, sinon Doctrine (qui compare les objets par identité) y voit un changement
        if ($name->value !== $this->name->value) {
            $this->name = $name;
        }
    }

    /**
     * Un nouveau code : l'ancien ne marche plus, les élèves déjà rattachés restent.
     */
    public function renewJoinCode(JoinCode $joinCode): void
    {
        $this->joinCode = $joinCode;
    }

    /**
     * Rattache un enfant sous le nom que verra l'enseignant.
     *
     * @throws AlreadyInClassroomException
     * @throws ClassroomFullException
     * @throws DisplayNameTakenException
     */
    public function addChild(Child $child, DisplayName $displayName): ClassroomChild
    {
        if ($this->member($child->id()) instanceof ClassroomChild) {
            throw AlreadyInClassroomException::of($this->id, $child->id());
        }
        if ($this->isFull()) {
            throw ClassroomFullException::of($this->id);
        }
        $key = $displayName->key();
        foreach ($this->children as $member) {
            if ($member->nameKey() === $key) {
                throw DisplayNameTakenException::in($this->id);
            }
        }
        $member = new ClassroomChild($this, $child, $displayName);
        $this->children->add($member);
        // côté inverse de la relation : Doctrine ne voit pas ce changement sans un champ de Classroom modifié
        $this->stampUpdate();

        return $member;
    }

    /**
     * Retire un enfant (son parent le retire, ou l'enseignant) : l'enseignant perd tout accès à sa progression.
     *
     * @throws ClassroomNotFoundException si l'enfant n'est pas dans la classe
     */
    public function removeChild(ChildId $childId): ClassroomChild
    {
        $member = $this->member($childId) ?? throw ClassroomNotFoundException::forChild($this->id, $childId);
        $this->children->removeElement($member);
        $this->stampUpdate();

        return $member;
    }

    /**
     * L'élève, pour l'enseignant qui suit sa progression.
     *
     * @throws ClassroomNotFoundException l'enfant n'est pas dans cette classe
     */
    public function getMember(ChildId $childId): ClassroomChild
    {
        return $this->member($childId) ?? throw ClassroomNotFoundException::forChild($this->id, $childId);
    }

    /**
     * Le chapitre (`<niveau>/<matiere>/<cours>`) est-il dans les matières de la classe ? Toutes : oui.
     */
    public function covers(string $pack): bool
    {
        return null === $this->subjects || \in_array(explode('/', $pack)[1] ?? '', $this->subjects, true);
    }

    public function member(ChildId $childId): ?ClassroomChild
    {
        return $this->children->findFirst(static fn (int $key, ClassroomChild $member): bool => $member->child()->id()->equals($childId));
    }

    public function isFull(): bool
    {
        return $this->children->count() >= self::MAX_CHILDREN;
    }

    public function isTaughtBy(AdultId $adultId): bool
    {
        return $this->teacher->id()->equals($adultId);
    }

    public function id(): ClassroomId
    {
        return $this->id;
    }

    public function teacher(): Adult
    {
        return $this->teacher;
    }

    public function name(): ClassroomName
    {
        return $this->name;
    }

    /**
     * @return list<Subject>|null null : toutes les matières
     */
    public function subjects(): ?array
    {
        return null === $this->subjects ? null : array_map(Subject::from(...), $this->subjects);
    }

    public function joinCode(): JoinCode
    {
        return $this->joinCode;
    }

    /**
     * @return list<ClassroomChild> par nom
     */
    public function children(): array
    {
        return array_values($this->children->toArray());
    }

    public function childCount(): int
    {
        return $this->children->count();
    }
}
