<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Classroom\Classroom;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Une classe portée par un poste : son enseignant l'a préparé pour elle (date d'ajout = date de création de la ligne).
 * Les élèves de la classe y ouvrent leur partie par la liste de la classe. Seul Device crée et retire ces liens ; la
 * classe supprimée, ils partent avec elle.
 */
#[ORM\Entity]
#[ORM\Table(name: 'device_classroom')]
#[ORM\HasLifecycleCallbacks]
class DeviceClassroom
{
    use TimestampsTrait;

    /** Dernière partie ouverte par un élève de la classe sur ce poste. */
    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $lastUsedAt = null;

    /**
     * @internal par Device::addClassroom()
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'classrooms')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Device $device,
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Classroom $classroom,
    ) {
        $this->stampCreation();
    }

    public function device(): Device
    {
        return $this->device;
    }

    public function classroom(): Classroom
    {
        return $this->classroom;
    }

    public function addedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function lastUsedAt(): ?\DateTimeImmutable
    {
        return $this->lastUsedAt;
    }

    /**
     * @internal par Device::linkThroughClassroom()
     */
    public function touch(): void
    {
        $this->lastUsedAt = Clock::get()->now();
    }
}
