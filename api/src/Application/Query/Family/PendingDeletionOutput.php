<?php

declare(strict_types=1);

namespace App\Application\Query\Family;

use App\Domain\Family\DeletionRequest;

final readonly class PendingDeletionOutput
{
    public function __construct(
        public string $requestedBy,
        public \DateTimeImmutable $requestedAt,
        public \DateTimeImmutable $deleteAt,
    ) {
    }

    public static function of(DeletionRequest $request): self
    {
        return new self($request->requestedBy->value, $request->requestedAt, $request->deleteAt());
    }
}
