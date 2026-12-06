<?php

declare(strict_types=1);

namespace App\Application\Bus;

/**
 * Une commande qui ne tourne jamais deux fois en même temps pour la même ressource (essais de code comptés,
 * code à usage unique, carte d'un enfant) : la suivante attend la fin de la première, transaction comprise.
 */
interface ExclusiveInput
{
    /**
     * Le cas d'usage et la ressource, sans secret en clair (empreinte d'une clé ou d'un code).
     */
    public function lockKey(): string;
}
