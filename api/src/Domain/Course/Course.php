<?php

declare(strict_types=1);

namespace App\Domain\Course;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un chapitre écrit par un adulte et donné à des enfants ou à des classes ; le jeu le reçoit sur les appareils de ses
 * destinataires. Niveau et matière sont fixés à la création : ils font son chemin dans le jeu
 * (`<niveau>/<matiere>/perso-<id>`), qui garde les étoiles et sert aux filtres par matière du suivi. Chaque
 * modification du contenu avance sa version. Le compte de l'auteur supprimé, le chapitre d'une famille reste aux
 * parents de ses destinataires (auteur null).
 */
#[ORM\Entity]
#[ORM\Table(name: 'course')]
#[ORM\Index(name: 'course_author', columns: ['author_id'])]
#[ORM\HasLifecycleCallbacks]
class Course
{
    use TimestampsTrait;

    /** Chapitres écrits au plus par adulte. */
    public const int MAX_PER_AUTHOR = 100;

    /** Préfixe du dernier segment du chemin, qui ne croise jamais un chapitre officiel. */
    public const string PATH_PREFIX = 'perso-';

    #[ORM\Id]
    #[ORM\Column(type: 'course_id')]
    private CourseId $id;

    #[ORM\Column(length: 80)]
    private string $title;

    #[ORM\Column(length: 16)]
    private string $icon;

    #[ORM\Column]
    private int $version = 1;

    /** @var Collection<int, CourseChild> */
    #[ORM\OneToMany(targetEntity: CourseChild::class, mappedBy: 'course', cascade: ['persist', 'remove'], orphanRemoval: true)]
    private Collection $children;

    /** @var Collection<int, CourseClassroom> */
    #[ORM\OneToMany(targetEntity: CourseClassroom::class, mappedBy: 'course', cascade: ['persist', 'remove'], orphanRemoval: true)]
    private Collection $classrooms;

    private function __construct(
        #[ORM\Column(length: CourseOrigin::MAX_LENGTH, enumType: CourseOrigin::class)]
        private CourseOrigin $origin,
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: true, onDelete: 'SET NULL')]
        private ?Adult $author,
        #[ORM\Column(length: Level::MAX_LENGTH, enumType: Level::class)]
        private Level $level,
        #[ORM\Column(length: 30, enumType: Subject::class)]
        private Subject $subject,
        #[ORM\Column(type: 'course_content')]
        private CourseContent $content,
    ) {
        $this->id = CourseId::generate();
        $this->children = new ArrayCollection();
        $this->classrooms = new ArrayCollection();
        $this->describe($content);
        $this->stampCreation();
    }

    public static function write(CourseOrigin $origin, Adult $author, Level $level, Subject $subject, CourseContent $content): self
    {
        return new self($origin, $author, $level, $subject, $content);
    }

    /**
     * Remplace le contenu, si personne ne l'a modifié depuis la version lue.
     *
     * @return bool faux si la version a changé entre-temps (rien n'est modifié)
     */
    public function rewrite(int $baseVersion, CourseContent $content): bool
    {
        if ($baseVersion !== $this->version) {
            return false;
        }
        $this->content = $content;
        $this->describe($content);
        ++$this->version;

        return true;
    }

    /**
     * Remplace les enfants destinataires que $visible retient ; les autres restent.
     *
     * @param list<Child> $children
     * @param \Closure(Child): bool $visible
     */
    public function giveToChildren(array $children, \Closure $visible): void
    {
        $wanted = [];
        foreach ($children as $child) {
            $wanted[$child->id()->value] = $child;
        }
        foreach ($this->children as $recipient) {
            $id = $recipient->child()->id()->value;
            if (isset($wanted[$id])) {
                unset($wanted[$id]);
            } elseif ($visible($recipient->child())) {
                $this->children->removeElement($recipient);
            }
        }
        foreach ($wanted as $child) {
            $this->children->add(new CourseChild($this, $child));
        }
        $this->stampUpdate();
    }

    /**
     * Remplace les classes destinataires.
     *
     * @param list<Classroom> $classrooms
     */
    public function giveToClassrooms(array $classrooms): void
    {
        $wanted = [];
        foreach ($classrooms as $classroom) {
            $wanted[$classroom->id()->value] = $classroom;
        }
        foreach ($this->classrooms as $recipient) {
            $id = $recipient->classroom()->id()->value;
            if (isset($wanted[$id])) {
                unset($wanted[$id]);
            } else {
                $this->classrooms->removeElement($recipient);
            }
        }
        foreach ($wanted as $classroom) {
            $this->classrooms->add(new CourseClassroom($this, $classroom));
        }
        $this->stampUpdate();
    }

    /**
     * Retire cet enfant des destinataires (son parent auteur ne le suit plus) ; les autres destinataires restent.
     */
    public function withdrawChild(ChildId $childId): void
    {
        foreach ($this->children as $recipient) {
            if ($recipient->child()->id()->equals($childId)) {
                $this->children->removeElement($recipient);
                $this->stampUpdate();
            }
        }
    }

    /**
     * Le compte de l'auteur est supprimé : le chapitre reste aux parents de ses destinataires.
     */
    public function forgetAuthor(): void
    {
        $this->author = null;
    }

    /**
     * L'auteur peut le modifier ; pour un chapitre d'une famille, aussi chaque parent d'un enfant destinataire.
     */
    public function isEditableBy(AdultId $adultId): bool
    {
        if (true === $this->author?->id()->equals($adultId)) {
            return true;
        }

        return CourseOrigin::Family === $this->origin && [] !== array_filter(
            $this->children(),
            static fn (Child $child): bool => $child->isGuardian($adultId),
        );
    }

    /**
     * Un chapitre d'enseignant donné à l'élève lui-même lui parvient par cette classe : une classe de l'auteur qui a la
     * matière du chapitre (Classroom::covers()), où l'élève est rattaché. C'est aussi la condition pour que son parent
     * le voie et que l'enseignant le nomme parmi les destinataires ou le lui donne. Faux pour un chapitre d'une famille.
     */
    public function reachesPupilsOf(Classroom $classroom): bool
    {
        return CourseOrigin::Classroom === $this->origin
            && $this->author instanceof Adult
            && $classroom->isTaughtBy($this->author->id())
            && $classroom->covers($this->path());
    }

    /**
     * La classe par laquelle le chapitre, donné à l'élève lui-même, lui parvient (reachesPupilsOf()) ; null pour un
     * chapitre d'une famille, ou un élève qui n'est plus dans une classe de l'auteur qui a la matière.
     *
     * @param list<ClassroomChild> $memberships les rattachements de l'enfant
     */
    public function teacherClassroomOf(array $memberships): ?Classroom
    {
        foreach ($memberships as $membership) {
            if ($this->reachesPupilsOf($membership->classroom())) {
                return $membership->classroom();
            }
        }

        return null;
    }

    /**
     * Une classe destinataire parmi celles-ci, null s'il n'y en a pas.
     *
     * @param list<Classroom> $classrooms
     */
    public function givenClassroomAmong(array $classrooms): ?Classroom
    {
        foreach ($this->classrooms() as $recipient) {
            foreach ($classrooms as $classroom) {
                if ($classroom->id()->equals($recipient->id())) {
                    return $classroom;
                }
            }
        }

        return null;
    }

    /**
     * Le chapitre est donné à l'enfant lui-même et lui parvient : d'une famille, ou d'un enseignant tant que l'élève est
     * dans une de ses classes qui a la matière (teacherClassroomOf()).
     *
     * @param list<ClassroomChild> $memberships les rattachements de l'enfant
     */
    public function reachesChild(ChildId $childId, array $memberships): bool
    {
        if (!$this->isGivenToChild($childId)) {
            return false;
        }

        return CourseOrigin::Family === $this->origin || $this->teacherClassroomOf($memberships) instanceof Classroom;
    }

    /**
     * L'enfant reçoit le chapitre : donné à lui-même (reachesChild()) ou à une de ses classes.
     *
     * @param list<ClassroomChild> $memberships les rattachements de l'enfant
     */
    public function isReceivedBy(ChildId $childId, array $memberships): bool
    {
        return $this->reachesChild($childId, $memberships) || $this->givenClassroomAmong(array_map(
            static fn (ClassroomChild $membership): Classroom => $membership->classroom(),
            $memberships,
        )) instanceof Classroom;
    }

    public function isGivenToChild(ChildId $childId): bool
    {
        return [] !== array_filter($this->children(), static fn (Child $child): bool => $child->id()->equals($childId));
    }

    public function path(): string
    {
        return $this->level->value.'/'.$this->subject->value.'/'.self::PATH_PREFIX.$this->id->value;
    }

    public function id(): CourseId
    {
        return $this->id;
    }

    public function origin(): CourseOrigin
    {
        return $this->origin;
    }

    public function author(): ?Adult
    {
        return $this->author;
    }

    public function level(): Level
    {
        return $this->level;
    }

    public function subject(): Subject
    {
        return $this->subject;
    }

    public function content(): CourseContent
    {
        return $this->content;
    }

    public function title(): string
    {
        return $this->title;
    }

    public function icon(): string
    {
        return $this->icon;
    }

    public function version(): int
    {
        return $this->version;
    }

    /**
     * @return list<Child> les enfants destinataires
     */
    public function children(): array
    {
        return array_values($this->children->map(static fn (CourseChild $recipient): Child => $recipient->child())->toArray());
    }

    /**
     * @return list<Classroom> les classes destinataires
     */
    public function classrooms(): array
    {
        return array_values($this->classrooms->map(static fn (CourseClassroom $recipient): Classroom => $recipient->classroom())->toArray());
    }

    private function describe(CourseContent $content): void
    {
        $this->title = mb_substr($content->title(), 0, 80);
        $this->icon = mb_substr($content->icon(), 0, 16);
    }
}
