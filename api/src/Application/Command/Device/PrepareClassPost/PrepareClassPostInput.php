<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PrepareClassPost;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\Secret;

/**
 * Préparer cet ordinateur comme poste d'une classe, avec le code de poste de l'enseignant tel que tapé. $deviceKey :
 * la clé que l'ordinateur a déjà (cookie), pour lui ajouter la classe. $label : pour un nouveau poste seulement.
 *
 * @implements CommandInput<PrepareClassPostOutput>
 */
final readonly class PrepareClassPostInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public string $postCode,
        public ?DeviceKey $deviceKey = null,
        public ?DeviceLabel $label = null,
    ) {
    }

    /**
     * Les essais avec un même code passent l'un après l'autre : il ne sert qu'une fois.
     */
    public function lockKey(): string
    {
        return 'post-code:'.hash('sha256', Secret::normalizeCode($this->postCode));
    }
}
