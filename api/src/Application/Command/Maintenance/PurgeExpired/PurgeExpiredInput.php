<?php

declare(strict_types=1);

namespace App\Application\Command\Maintenance\PurgeExpired;

use App\Application\Bus\CommandInput;

/**
 * Supprime les données qui ne servent plus : invitations et codes échus, profils inutilisés d'un poste partagé,
 * appareils vides, enfants sans parent, messages en échec depuis 30 jours.
 *
 * @implements CommandInput<PurgeExpiredOutput>
 */
final readonly class PurgeExpiredInput implements CommandInput
{
}
