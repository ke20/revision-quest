<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\Exception\ChildNotLinkedException;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\FamilyDeviceException;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Un appareil relié à des enfants, par le code d'un parent ou la carte de l'enfant. Il s'identifie par sa clé (cookie
 * rq_device), dont seule l'empreinte est gardée. Un parent le retire en le déliant de ses enfants : sans enfant, la
 * clé ne donne plus accès à rien.
 *
 * - Appareil familial : une seule famille (des enfants qui ont un parent en commun).
 * - Poste partagé (école, CDI) : plusieurs familles. Préparé par un enseignant pour sa classe, c'est un poste de
 *   classe : il porte une ou plusieurs classes (DeviceClassroom), dont les élèves ouvrent leur partie par la liste de
 *   la classe et leur code.
 *
 * Le code de l'enfant est demandé sur un poste partagé, sur un appareil qui porte plusieurs enfants (tablette d'une
 * fratrie), et une fois pour un enfant resté seul après le départ d'un autre (DeviceChild::isPinRequired()). Un seul
 * enfant est alors déverrouillé à la fois, pour DeviceChild::UNLOCK_DURATION. Seul enfant d'un appareil familial :
 * toujours déverrouillé.
 */
#[ORM\Entity]
#[ORM\Table(name: 'device')]
#[ORM\HasLifecycleCallbacks]
class Device
{
    use TimestampsTrait;

    #[ORM\Id]
    #[ORM\Column(type: 'device_id')]
    private DeviceId $id;

    /** @var Collection<int, DeviceChild> */
    #[ORM\OneToMany(targetEntity: DeviceChild::class, mappedBy: 'device', cascade: ['persist', 'remove'], orphanRemoval: true)]
    #[ORM\OrderBy(['createdAt' => 'ASC'])]
    private Collection $links;

    /** @var Collection<int, DeviceClassroom> */
    #[ORM\OneToMany(targetEntity: DeviceClassroom::class, mappedBy: 'device', cascade: ['persist', 'remove'], orphanRemoval: true)]
    #[ORM\OrderBy(['createdAt' => 'ASC'])]
    private Collection $classrooms;

    /** Dernière écriture d'une sauvegarde depuis cet appareil. */
    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $lastSyncAt = null;

    private function __construct(
        /** Empreinte de la clé (SecretHasher), jamais la clé. */
        #[ORM\Column(length: 64, unique: true)]
        private string $keyHash,
        #[ORM\Column(type: 'device_label', length: DeviceLabel::MAX_LENGTH)]
        private DeviceLabel $label,
        /** Poste partagé, choisi à la création. */
        #[ORM\Column]
        private bool $shared,
    ) {
        $this->id = DeviceId::generate();
        $this->links = new ArrayCollection();
        $this->classrooms = new ArrayCollection();
        $this->stampCreation();
    }

    public static function register(string $keyHash, DeviceLabel $label, bool $shared = false): self
    {
        return new self($keyHash, $label, $shared);
    }

    /**
     * Cet enfant peut-il s'y relier ? Un poste partagé accepte tout le monde ; un appareil familial, seulement un enfant
     * de la famille déjà reliée (au moins un parent en commun).
     */
    public function accepts(Child $child): bool
    {
        return $this->shared
            || $this->links->isEmpty()
            || $this->links->exists(static fn (int $key, DeviceChild $link): bool => $link->child()->sharesGuardianWith($child));
    }

    /**
     * Relie un enfant (déjà relié : rien ne change). Il vient de prouver qui il est (code d'un parent, ou carte et
     * code) : il est déverrouillé.
     */
    public function link(Child $child): void
    {
        if (!$this->accepts($child)) {
            // garde : PairDevice vérifie accepts() et crée sinon un nouvel appareil
            throw new \LogicException('A family device only carries one family.');
        }
        $link = $this->findLink($child->id());
        if ($link instanceof DeviceChild) {
            $link->touch();
        } else {
            $this->links->add(new DeviceChild($this, $child));
            // côté inverse de la relation : Doctrine ne voit pas ce changement sans un champ de Device modifié
            $this->stampUpdate();
        }
        if ($this->requiresPin($child->id())) {
            $this->unlock($child->id());
        }
    }

    /**
     * Un enseignant prépare ce poste pour sa classe (déjà portée : rien ne change).
     *
     * @throws FamilyDeviceException un appareil familial ne devient pas poste de classe
     */
    public function addClassroom(Classroom $classroom): void
    {
        if (!$this->shared) {
            throw FamilyDeviceException::withId($this->id);
        }
        if (!$this->findClassroom($classroom->id()) instanceof DeviceClassroom) {
            $this->classrooms->add(new DeviceClassroom($this, $classroom));
            $this->stampUpdate();
        }
    }

    /**
     * Le poste ne porte plus cette classe : les élèves reliés par elle en sont retirés.
     */
    public function removeClassroom(ClassroomId $classroomId): void
    {
        $link = $this->findClassroom($classroomId);
        if ($link instanceof DeviceClassroom) {
            $this->classrooms->removeElement($link);
            foreach ($this->links->toArray() as $child) {
                if (true === $child->classroom()?->id()->equals($classroomId)) {
                    $this->unlink($child->child()->id());
                }
            }
            $this->stampUpdate();
        }
    }

    public function carries(ClassroomId $classroomId): bool
    {
        return $this->findClassroom($classroomId) instanceof DeviceClassroom;
    }

    /**
     * Un élève a ouvert sa partie par la liste de sa classe, avec son code : il est relié (par la classe, s'il ne
     * l'était pas déjà autrement) et déverrouillé.
     */
    public function linkThroughClassroom(Child $child, Classroom $classroom): void
    {
        // garde : UnlockClassPupil vérifie carries() avant
        $classroomLink = $this->findClassroom($classroom->id()) ?? throw new \LogicException('This post does not carry the classroom.');
        $link = $this->findLink($child->id());
        if ($link instanceof DeviceChild) {
            $link->touch();
        } else {
            $this->links->add(new DeviceChild($this, $child, $classroom));
            $this->stampUpdate();
        }
        $classroomLink->touch();
        $this->unlock($child->id());
    }

    /**
     * L'élève a quitté la classe : son lien part s'il passait par elle (relié par une carte, il reste).
     */
    public function unlinkThroughClassroom(ClassroomId $classroomId, ChildId $childId): void
    {
        if (true === $this->findLink($childId)?->classroom()?->id()->equals($classroomId)) {
            $this->unlink($childId);
        }
    }

    /**
     * Ni classe ni enfant : la clé ne donne plus accès à rien.
     */
    public function isEmpty(): bool
    {
        return $this->links->isEmpty() && $this->classrooms->isEmpty();
    }

    /**
     * @return list<DeviceClassroom> de la plus anciennement ajoutée à la plus récente
     */
    public function classroomLinks(): array
    {
        return array_values($this->classrooms->toArray());
    }

    /**
     * Le code de cet enfant est demandé : poste partagé, plusieurs enfants reliés, ou code attendu après le départ
     * d'un autre enfant.
     */
    public function requiresPin(ChildId $childId): bool
    {
        return $this->shared || $this->links->count() > 1 || true === $this->findLink($childId)?->isPinRequired();
    }

    /**
     * Un code faux pour cet enfant : les essais qui restent ; au dernier, son profil est retiré de l'appareil.
     *
     * @throws ChildNotLinkedException
     */
    public function recordWrongPin(ChildId $childId): int
    {
        $attemptsLeft = $this->linkOf($childId)->recordFailedPinAttempt();
        if (0 === $attemptsLeft) {
            $this->unlink($childId);
        }

        return $attemptsLeft;
    }

    /**
     * Un parent retire l'appareil : il le délie de ses enfants, les autres familles le gardent.
     */
    public function unlinkChildrenOf(AdultId $adultId): void
    {
        foreach ($this->children() as $child) {
            if ($child->isGuardian($adultId)) {
                $this->unlink($child->id());
            }
        }
    }

    /**
     * « Oublier cet appareil » : seulement un appareil familial ; sur un poste partagé, chaque enfant retire son profil.
     *
     * @throws DeviceActionRefusedException
     */
    public function assertForgettable(): void
    {
        if ($this->shared) {
            throw DeviceActionRefusedException::shared();
        }
    }

    /**
     * Déverrouille cet enfant ; celui qui l'était avant est verrouillé.
     *
     * @throws ChildNotLinkedException
     */
    public function unlock(ChildId $childId): void
    {
        $link = $this->linkOf($childId);
        foreach ($this->links as $other) {
            if ($other !== $link) {
                $other->lock();
            }
        }
        $link->unlock();
    }

    /**
     * Termine la session : plus aucun enfant déverrouillé.
     */
    public function lock(): void
    {
        foreach ($this->links as $link) {
            $link->lock();
        }
    }

    /**
     * Peut jouer et synchroniser : relié, et code pas demandé ou déverrouillé avec son code.
     */
    public function isUnlocked(ChildId $childId): bool
    {
        $link = $this->findLink($childId);

        return $link instanceof DeviceChild && (!$this->requiresPin($childId) || $link->isUnlocked());
    }

    /**
     * Lire ou écrire sa sauvegarde : relié, et déverrouillé si son code est demandé.
     *
     * @throws ChildNotLinkedException
     * @throws DeviceActionRefusedException
     */
    public function assertUnlocked(ChildId $childId): void
    {
        $this->linkOf($childId);
        if (!$this->isUnlocked($childId)) {
            throw DeviceActionRefusedException::childLocked();
        }
    }

    /**
     * Une sauvegarde écrite : l'enfant joue encore, son déverrouillage repart pour DeviceChild::UNLOCK_DURATION.
     *
     * @throws ChildNotLinkedException
     * @throws DeviceActionRefusedException
     */
    public function recordSync(ChildId $childId): void
    {
        $this->assertUnlocked($childId);
        $link = $this->linkOf($childId);
        if ($this->requiresPin($childId)) {
            $link->extendUnlock();
        } else {
            $link->touch();
        }
        $this->lastSyncAt = Clock::get()->now();
    }

    /**
     * L'enfant retire son profil de cet appareil ; s'il demande le code, seulement l'enfant déverrouillé.
     *
     * @throws DeviceActionRefusedException
     */
    public function removeChild(ChildId $childId): void
    {
        if ($this->findLink($childId) instanceof DeviceChild && !$this->isUnlocked($childId)) {
            throw DeviceActionRefusedException::childLocked();
        }
        $this->unlink($childId);
    }

    /**
     * Le lien de cet enfant.
     *
     * @throws ChildNotLinkedException
     */
    public function linkOf(ChildId $childId): DeviceChild
    {
        return $this->findLink($childId) ?? throw ChildNotLinkedException::to($this->id, $childId);
    }

    public function isShared(): bool
    {
        return $this->shared;
    }

    /**
     * Délie un enfant (pas relié : rien ne change). Les enfants qui restent sont verrouillés et devront taper leur code.
     */
    public function unlink(ChildId $childId): void
    {
        $link = $this->findLink($childId);
        if ($link instanceof DeviceChild) {
            $this->links->removeElement($link);
            foreach ($this->links as $other) {
                $other->requirePin();
            }
            $this->stampUpdate();
        }
    }

    public function isLinkedTo(ChildId $childId): bool
    {
        return $this->findLink($childId) instanceof DeviceChild;
    }

    public function rename(DeviceLabel $label): void
    {
        // même valeur : on garde l'objet, sinon Doctrine (qui compare les objets par identité) y voit un changement
        if ($label->value !== $this->label->value) {
            $this->label = $label;
        }
    }

    public function id(): DeviceId
    {
        return $this->id;
    }

    public function label(): DeviceLabel
    {
        return $this->label;
    }

    public function lastSyncAt(): ?\DateTimeImmutable
    {
        return $this->lastSyncAt;
    }

    /**
     * @return list<Child> du plus anciennement relié au plus récent
     */
    public function children(): array
    {
        return array_values($this->links->map(static fn (DeviceChild $link): Child => $link->child())->toArray());
    }

    private function findClassroom(ClassroomId $classroomId): ?DeviceClassroom
    {
        return $this->classrooms->findFirst(static fn (int $key, DeviceClassroom $link): bool => $link->classroom()->id()->equals($classroomId));
    }

    private function findLink(ChildId $childId): ?DeviceChild
    {
        return $this->links->findFirst(static fn (int $key, DeviceChild $link): bool => $link->child()->id()->equals($childId));
    }
}
