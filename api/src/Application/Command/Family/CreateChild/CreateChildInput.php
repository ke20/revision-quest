<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;

/**
 * @implements CommandInput<CreateChildOutput>
 */
final readonly class CreateChildInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public Pseudo $pseudo,
        public Level $level,
        public Avatar $avatar,
    ) {
    }
}
