<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;

/**
 * @implements CommandInput<CreateChildOutput>
 */
final readonly class CreateChildInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public Pseudo $pseudo,
        public Level $level,
        public Avatar $avatar,
    ) {
    }

    /**
     * Le verrou de l'adulte (AdultLock) : deux créations en même temps ne dépassent pas le plafond d'enfants, et le
     * rôle ne change pas pendant la création.
     */
    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
