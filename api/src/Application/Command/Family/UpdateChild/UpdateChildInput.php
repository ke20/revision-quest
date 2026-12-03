<?php

declare(strict_types=1);

namespace App\Application\Command\Family\UpdateChild;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;

/**
 * Les champs à changer ; null : inchangé.
 *
 * @implements CommandInput<UpdateChildOutput>
 */
final readonly class UpdateChildInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ?Pseudo $pseudo = null,
        public ?Level $level = null,
        public ?Avatar $avatar = null,
    ) {
    }
}
