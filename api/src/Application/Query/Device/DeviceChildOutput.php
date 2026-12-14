<?php

declare(strict_types=1);

namespace App\Application\Query\Device;

use App\Application\Bus\Output;
use App\Domain\Device\Device;
use App\Domain\Family\Child;

/**
 * Ce qu'un appareil sait d'un enfant relié : ni ses parents, ni ses classes. Son état de verrouillage, le type de son
 * code (celui qu'il a, sinon celui qu'il choisira), et la classe par laquelle il est relié sur un poste de classe.
 */
final readonly class DeviceChildOutput implements Output
{
    public function __construct(
        public string $id,
        public string $pseudo,
        public string $level,
        public string $avatar,
        public bool $unlocked,
        public bool $hasPin,
        public string $pinKind,
        public ?string $classroomId,
    ) {
    }

    public static function of(Device $device, Child $child): self
    {
        return new self(
            $child->id()->value,
            $child->pseudo()->value,
            $child->level()->value,
            $child->avatar()->value,
            $device->isUnlocked($child->id()),
            $child->hasPin(),
            $child->pinKind()->value,
            $device->linkOf($child->id())->classroom()?->id()->value,
        );
    }
}
