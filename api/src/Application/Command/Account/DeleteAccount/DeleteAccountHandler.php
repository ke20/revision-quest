<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteAccount;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\ChildRepository;

/**
 * Supprime le compte. Un enfant dont cet adulte était le seul parent est supprimé avec lui ; un enfant qui a un autre
 * parent reste, sans cet adulte. Supprimer un enfant supprime ses liens avec les appareils, sa carte et ses codes (clés
 * étrangères en cascade). Les classes s'ajouteront ici (étape 8).
 */
final readonly class DeleteAccountHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
    ) {
    }

    public function __invoke(DeleteAccountInput $input): DeleteAccountOutput
    {
        $adult = $this->adults->get($input->adultId);

        $deleted = [];
        $kept = [];
        foreach ($this->children->findByGuardian($adult->id()) as $child) {
            if ($child->isOnlyGuardian($adult->id())) {
                $this->children->remove($child);
                $deleted[] = $child->id()->value;
            } else {
                $child->removeGuardian($adult->id());
                $kept[] = $child->id()->value;
            }
        }
        $this->adults->remove($adult);

        return new DeleteAccountOutput(deletedChildren: $deleted, keptChildren: $kept);
    }
}
