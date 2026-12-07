<?php

declare(strict_types=1);

namespace App\Domain\Sync;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * La copie du serveur de la sauvegarde d'un enfant, avec son numéro de version : 1 à la première écriture, +1 à chaque
 * écriture. Le jeu écrit en donnant la version qu'il a lue avant de fusionner ; si elle a changé entre-temps (un autre
 * appareil a écrit), l'écriture est refusée et le jeu refusionne. Supprimer l'enfant supprime sa copie.
 */
#[ORM\Entity]
#[ORM\Table(name: 'child_save')]
#[ORM\HasLifecycleCallbacks]
class ChildSave
{
    use TimestampsTrait;

    #[ORM\Column]
    private int $version = 1;

    private function __construct(
        #[ORM\Id]
        #[ORM\OneToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Column(type: 'save_data', options: ['jsonb' => true])]
        private SaveData $data,
    ) {
        $this->stampCreation();
    }

    /**
     * Première écriture (le jeu avait lu la version 0 : rien sur le serveur).
     */
    public static function first(Child $child, SaveData $data): self
    {
        return new self($child, $data);
    }

    /**
     * Écrit si $baseVersion est la version actuelle ; sinon rien ne change (false).
     */
    public function write(int $baseVersion, SaveData $data): bool
    {
        if ($baseVersion !== $this->version) {
            return false;
        }
        $this->data = $data;
        ++$this->version;
        // la date rendue au jeu tout de suite, sans attendre l'enregistrement
        $this->stampUpdate();

        return true;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function version(): int
    {
        return $this->version;
    }

    public function data(): SaveData
    {
        return $this->data;
    }
}
