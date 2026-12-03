<?php

declare(strict_types=1);

namespace App\Domain\Family;

/**
 * Ce que devient une demande de suppression.
 */
enum DeletionOutcome
{
    /** Seul parent : le profil est supprimé tout de suite. */
    case Immediate;
    /** Nouvelle demande : les autres parents sont à prévenir. */
    case Requested;
    /** Une demande était déjà en cours : elle est gardée telle quelle. */
    case AlreadyRequested;
}
