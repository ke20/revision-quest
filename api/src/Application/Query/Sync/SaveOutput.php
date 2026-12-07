<?php

declare(strict_types=1);

namespace App\Application\Query\Sync;

use App\Application\Bus\Output;
use App\Domain\Sync\ChildSave;

/**
 * La copie du serveur : sa version, la sauvegarde en texte JSON (telle que gardée) et sa date.
 */
final readonly class SaveOutput implements Output
{
    public function __construct(
        public int $version,
        public string $data,
        public \DateTimeImmutable $updatedAt,
    ) {
    }

    public static function of(ChildSave $save): self
    {
        return new self($save->version(), $save->data()->json, $save->updatedAt());
    }
}
