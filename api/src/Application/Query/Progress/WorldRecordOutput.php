<?php

declare(strict_types=1);

namespace App\Application\Query\Progress;

use App\Application\Bus\Output;
use App\Domain\Progress\WorldProgress;

final readonly class WorldRecordOutput implements Output
{
    public function __construct(
        public string $pack,
        public string $world,
        public int $stars,
        public float $accuracy,
        public bool $completed,
        public ?\DateTimeImmutable $firstCompletedAt,
        public \DateTimeImmutable $updatedAt,
    ) {
    }

    public static function of(WorldProgress $progress): self
    {
        return new self($progress->pack(), $progress->world(), $progress->stars(), $progress->accuracy(), $progress->isCompleted(), $progress->firstCompletedAt(), $progress->updatedAt());
    }
}
