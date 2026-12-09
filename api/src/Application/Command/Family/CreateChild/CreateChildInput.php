<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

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
     * Les créations d'un même adulte passent l'une après l'autre : deux créations en même temps ne dépassent pas le
     * plafond d'enfants.
     */
    public function lockKey(): string
    {
        return 'children:'.$this->adultId->value;
    }
}
