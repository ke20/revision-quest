<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Family\Exception\LastGuardianException;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Le profil d'un enfant : pseudo, niveau, avatar. Il n'a pas de compte ; ses parents le gèrent, tous avec les mêmes
 * droits. La progression lui appartient, quel que soit l'appareil ou le parent.
 */
#[ORM\Entity]
#[ORM\Table(name: 'child')]
#[ORM\HasLifecycleCallbacks]
class Child
{
    use TimestampsTrait;

    /** Enfants suivis au plus par un adulte (une famille, même recomposée, en a bien moins). */
    public const int MAX_PER_GUARDIAN = 20;

    /** Parents au plus pour un enfant, invitations en attente comprises (deux parents et deux beaux-parents). */
    public const int MAX_GUARDIANS = 4;

    #[ORM\Id]
    #[ORM\Column(type: 'child_id')]
    private ChildId $id;

    /** @var Collection<int, Guardian> */
    #[ORM\OneToMany(targetEntity: Guardian::class, mappedBy: 'child', cascade: ['persist', 'remove'], orphanRemoval: true)]
    #[ORM\OrderBy(['createdAt' => 'ASC'])]
    private Collection $guardians;

    /** La demande de suppression en cours (DeletionRequest), en deux colonnes : toutes deux null sans demande. */
    #[ORM\Column(type: 'adult_id', nullable: true)]
    private ?AdultId $deletionRequestedBy = null;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $deletionRequestedAt = null;

    /** Empreinte du code de l'enfant (PinHasher) ; null tant qu'un parent ne le lui a pas fait choisir. */
    #[ORM\Column(length: 255, nullable: true)]
    private ?string $pinHash = null;

    #[ORM\Column(length: PinKind::MAX_LENGTH, nullable: true, enumType: PinKind::class)]
    private ?PinKind $pinKind = null;

    private function __construct(
        #[ORM\Column(type: 'pseudo', length: Pseudo::MAX_LENGTH)]
        private Pseudo $pseudo,
        #[ORM\Column(length: Level::MAX_LENGTH, enumType: Level::class)]
        private Level $level,
        #[ORM\Column(type: 'avatar', length: Avatar::MAX_LENGTH)]
        private Avatar $avatar,
    ) {
        $this->id = ChildId::generate();
        $this->guardians = new ArrayCollection();
        $this->stampCreation();
    }

    /**
     * Le parent qui crée le profil en est le premier parent.
     *
     * @throws PrivacyNotAcceptedException
     * @throws WrongRoleException
     */
    public static function create(Adult $creator, Pseudo $pseudo, Level $level, Avatar $avatar): self
    {
        $child = new self($pseudo, $level, $avatar);
        $child->addGuardian($creator);

        return $child;
    }

    /**
     * Rattache un parent (déjà rattaché : rien ne change). Il doit avoir accepté la politique de confidentialité et
     * avoir un compte parent.
     *
     * @throws PrivacyNotAcceptedException
     * @throws WrongRoleException
     */
    public function addGuardian(Adult $adult): void
    {
        $adult->requireRole(Role::Parent);
        if (!$this->isGuardian($adult->id())) {
            $this->guardians->add(new Guardian($this, $adult));
            // côté inverse de la relation : Doctrine ne voit pas ce changement sans un champ de Child modifié
            $this->stampUpdate();
        }
    }

    /**
     * Un parent se retire lui-même. Sa demande de suppression en cours tombe avec lui.
     *
     * @throws LastGuardianException s'il est le seul parent (il supprime alors le profil)
     */
    public function removeGuardian(AdultId $adultId): void
    {
        if ($this->isOnlyGuardian($adultId)) {
            throw LastGuardianException::of($this->id);
        }
        $guardian = $this->guardian($adultId);
        if ($guardian instanceof Guardian) {
            $this->guardians->removeElement($guardian);
            $this->stampUpdate();
        }
        if ($this->pendingDeletion()?->requestedBy->equals($adultId)) {
            $this->cancelDeletion();
        }
    }

    public function isGuardian(AdultId $adultId): bool
    {
        return $this->guardian($adultId) instanceof Guardian;
    }

    /**
     * Les deux enfants ont au moins un parent en commun : une même famille (une fratrie).
     */
    public function sharesGuardianWith(self $other): bool
    {
        foreach ($this->guardians as $guardian) {
            if ($other->isGuardian($guardian->adult()->id())) {
                return true;
            }
        }

        return false;
    }

    /**
     * Cet adulte est le seul parent : une suppression qu'il demande se fait tout de suite.
     */
    public function isOnlyGuardian(AdultId $adultId): bool
    {
        return 1 === $this->guardians->count() && $this->isGuardian($adultId);
    }

    /**
     * Change les champs donnés (null : inchangé).
     */
    public function change(?Pseudo $pseudo = null, ?Level $level = null, ?Avatar $avatar = null): void
    {
        // même valeur : on garde l'objet, sinon Doctrine (qui compare les objets par identité) y voit un changement
        if ($pseudo instanceof Pseudo && $pseudo->value !== $this->pseudo->value) {
            $this->pseudo = $pseudo;
        }
        $this->level = $level ?? $this->level;
        if ($avatar instanceof Avatar && $avatar->value !== $this->avatar->value) {
            $this->avatar = $avatar;
        }
    }

    /**
     * Un parent demande la suppression : tout de suite s'il est le seul parent, sinon après DeletionRequest::DELAY.
     */
    public function requestDeletion(AdultId $by): DeletionOutcome
    {
        if (!$this->isGuardian($by)) {
            throw new \LogicException('Only a guardian can request the deletion of a child.');
        }
        if ($this->isOnlyGuardian($by)) {
            return DeletionOutcome::Immediate;
        }
        if ($this->pendingDeletion() instanceof DeletionRequest) {
            return DeletionOutcome::AlreadyRequested;
        }
        $this->deletionRequestedBy = $by;
        $this->deletionRequestedAt = Clock::get()->now();

        return DeletionOutcome::Requested;
    }

    /**
     * Le code choisi avec un parent (ou un nouveau, code oublié).
     */
    public function changePin(string $pinHash, PinKind $kind): void
    {
        $this->pinHash = $pinHash;
        $this->pinKind = $kind;
    }

    public function hasPin(): bool
    {
        return null !== $this->pinHash;
    }

    public function pinHash(): ?string
    {
        return $this->pinHash;
    }

    /**
     * Le type du code de l'enfant ; sans code, celui qu'il choisira à son niveau.
     */
    public function pinKind(): PinKind
    {
        return $this->pinKind ?? PinKind::forLevel($this->level);
    }

    public function cancelDeletion(): void
    {
        $this->deletionRequestedBy = null;
        $this->deletionRequestedAt = null;
    }

    public function id(): ChildId
    {
        return $this->id;
    }

    public function pseudo(): Pseudo
    {
        return $this->pseudo;
    }

    public function level(): Level
    {
        return $this->level;
    }

    public function avatar(): Avatar
    {
        return $this->avatar;
    }

    /**
     * @return list<Guardian> par date d'arrivée
     */
    public function guardians(): array
    {
        return array_values($this->guardians->toArray());
    }

    /**
     * @return list<Adult> les parents autres que cet adulte, par date d'arrivée
     */
    public function otherGuardians(AdultId $adultId): array
    {
        $others = [];
        foreach ($this->guardians as $guardian) {
            if (!$guardian->adult()->id()->equals($adultId)) {
                $others[] = $guardian->adult();
            }
        }

        return $others;
    }

    public function pendingDeletion(): ?DeletionRequest
    {
        if (!$this->deletionRequestedBy instanceof AdultId || !$this->deletionRequestedAt instanceof \DateTimeImmutable) {
            return null;
        }

        return new DeletionRequest($this->deletionRequestedBy, $this->deletionRequestedAt);
    }

    private function guardian(AdultId $adultId): ?Guardian
    {
        return $this->guardians->findFirst(static fn (int $key, Guardian $guardian): bool => $guardian->adult()->id()->equals($adultId));
    }
}
