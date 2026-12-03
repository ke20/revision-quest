<?php

declare(strict_types=1);

namespace App\Domain\Shared;

use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Les dates de création et de dernière modification d'une ligne (colonnes created_at et updated_at), que chaque table
 * porte. L'entité qui l'utilise a #[ORM\HasLifecycleCallbacks] et appelle stampCreation() dans son constructeur ;
 * Doctrine avance updatedAt à chaque modification enregistrée.
 */
trait TimestampsTrait
{
    #[ORM\Column(options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeImmutable $createdAt;

    #[ORM\Column(options: ['default' => 'CURRENT_TIMESTAMP'])]
    private \DateTimeImmutable $updatedAt;

    public function createdAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function updatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }

    /**
     * Appelé par Doctrine avant d'enregistrer une modification de la ligne.
     */
    #[ORM\PreUpdate]
    public function stampUpdate(): void
    {
        $this->updatedAt = Clock::get()->now();
    }

    private function stampCreation(): void
    {
        $this->createdAt = Clock::get()->now();
        $this->updatedAt = $this->createdAt;
    }
}
