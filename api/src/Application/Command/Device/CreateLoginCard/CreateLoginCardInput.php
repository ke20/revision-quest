<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreateLoginCard;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<CreateLoginCardOutput>
 */
final readonly class CreateLoginCardInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }

    /**
     * Une seule carte par enfant : deux créations simultanées passent l'une après l'autre.
     */
    public function lockKey(): string
    {
        return 'login-card:'.$this->childId->value;
    }
}
