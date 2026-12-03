<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\Adult;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un parent rattaché à un enfant. Tous les parents ont les mêmes droits ; la date d'arrivée est la date de création de
 * la ligne. Seul Child crée et retire ses parents.
 */
#[ORM\Entity]
#[ORM\Table(name: 'child_guardian')]
#[ORM\HasLifecycleCallbacks]
class Guardian
{
    use TimestampsTrait;

    /**
     * @internal par Child::create() et Child::addGuardian()
     */
    public function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne(inversedBy: 'guardians')]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        // pas de suppression en cascade : un compte se supprime par DeleteAccount, qui décide du sort de chaque enfant
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false)]
        private Adult $adult,
    ) {
        $this->stampCreation();
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function adult(): Adult
    {
        return $this->adult;
    }

    public function since(): \DateTimeImmutable
    {
        return $this->createdAt;
    }
}
