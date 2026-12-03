<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\CreateChild;

use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Infrastructure\Http\ValueObject;

final readonly class CreateChildPayload
{
    public function __construct(
        #[ValueObject(Pseudo::class)]
        public string $pseudo,
        #[ValueObject(Level::class)]
        public string $level,
        #[ValueObject(Avatar::class)]
        public string $avatar,
    ) {
    }
}
