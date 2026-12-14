<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassroomPosts;

use App\Application\Bus\Output;
use App\Domain\Device\DeviceClassroom;

/**
 * Un poste préparé pour la classe, pour son enseignant.
 */
final readonly class ClassroomPostOutput implements Output
{
    public function __construct(
        public string $deviceId,
        public string $label,
        public \DateTimeImmutable $addedAt,
        public ?\DateTimeImmutable $lastUsedAt,
    ) {
    }

    public static function of(DeviceClassroom $link): self
    {
        return new self($link->device()->id()->value, $link->device()->label()->value, $link->addedAt(), $link->lastUsedAt());
    }
}
