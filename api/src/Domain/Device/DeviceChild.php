<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Classroom\Classroom;
use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Un enfant relié à un appareil ; la date de liaison est la date de création de la ligne. Seul Device crée et retire
 * ses liens. Supprimer l'enfant supprime ses liens. Là où le code est demandé (Device::requiresPin()), le lien
 * porte aussi les codes faux de suite et la fin du déverrouillage.
 *
 * Sur un poste de classe, un enfant relié par la liste de sa classe garde cette classe : il revient par elle (ses codes
 * faux sont comptés par la classe, ClassroomChild), et son lien part quand il quitte la classe, quand la classe est
 * supprimée ou quand le poste ne la porte plus.
 */
#[ORM\Entity]
#[ORM\Table(name: 'device_child')]
#[ORM\HasLifecycleCallbacks]
class DeviceChild
{
    use TimestampsTrait;

    /** Codes faux de suite avant que le profil soit retiré de l'appareil. */
    public const int MAX_PIN_ATTEMPTS = 5;

    /** Durée d'un déverrouillage sans activité. */
    public const string UNLOCK_DURATION = '+10 minutes';

    #[ORM\Column]
    private int $failedPinAttempts = 0;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $unlockedUntil = null;

    /**
     * Un code juste est attendu avant de jouer, même seul sur l'appareil : posé quand un autre enfant le quitte (sinon,
     * faire partir les autres suffirait à ouvrir un profil sans son code), levé au premier code juste.
     */
    #[ORM\Column]
    private bool $pinRequired = false;

    /** Dernière liaison, dernier déverrouillage ou dernière sauvegarde écrite : un profil inutilisé est retiré d'un poste partagé (étape 9). */
    #[ORM\Column]
    private \DateTimeImmutable $lastUsedAt;

    /**
     * @internal par Device::link() et Device::linkThroughClassroom()
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'links')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Device $device,
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        /** La classe par laquelle il a été relié (poste de classe) ; null : carte ou code d'un parent. */
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: true, onDelete: 'CASCADE')]
        private ?Classroom $classroom = null,
    ) {
        $this->stampCreation();
        $this->lastUsedAt = $this->createdAt;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function classroom(): ?Classroom
    {
        return $this->classroom;
    }

    public function isPinRequired(): bool
    {
        return $this->pinRequired;
    }

    public function isUnlocked(): bool
    {
        return $this->unlockedUntil instanceof \DateTimeImmutable && Clock::get()->now() < $this->unlockedUntil;
    }

    public function unlockedUntil(): ?\DateTimeImmutable
    {
        return $this->unlockedUntil;
    }

    public function lastUsedAt(): \DateTimeImmutable
    {
        return $this->lastUsedAt;
    }

    /**
     * Un code faux : le nombre d'essais qui restent (0 : le profil est à retirer de l'appareil).
     */
    public function recordFailedPinAttempt(): int
    {
        ++$this->failedPinAttempts;

        return max(0, self::MAX_PIN_ATTEMPTS - $this->failedPinAttempts);
    }

    /**
     * @internal par Device::unlock()
     */
    public function unlock(): void
    {
        $now = Clock::get()->now();
        $this->unlockedUntil = $now->modify(self::UNLOCK_DURATION);
        $this->lastUsedAt = $now;
        $this->failedPinAttempts = 0;
        $this->pinRequired = false;
    }

    /**
     * @internal par Device::recordSync() : déverrouillé, il joue encore ; le déverrouillage repart de maintenant
     */
    public function extendUnlock(): void
    {
        if ($this->isUnlocked()) {
            $now = Clock::get()->now();
            $this->unlockedUntil = $now->modify(self::UNLOCK_DURATION);
            $this->lastUsedAt = $now;
        }
    }

    /**
     * @internal par Device::link() et Device::recordSync() : le profil sert encore
     */
    public function touch(): void
    {
        $this->lastUsedAt = Clock::get()->now();
    }

    /**
     * @internal par Device::unlink() : un autre enfant est parti, un code juste est attendu
     */
    public function requirePin(): void
    {
        $this->unlockedUntil = null;
        $this->pinRequired = true;
    }

    /**
     * @internal par Device::unlock() et Device::lock()
     */
    public function lock(): void
    {
        $this->unlockedUntil = null;
    }
}
