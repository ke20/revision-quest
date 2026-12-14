<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockClassPupil;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<UnlockClassPupilOutput>
 */
final readonly class UnlockClassPupilInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ClassroomId $classroomId,
        public ChildId $childId,
        public string $pin,
    ) {
    }

    /**
     * Les essais sur un même poste passent l'un après l'autre, comme UnlockDeviceChildInput (même clé : un seul enfant
     * déverrouillé à la fois). Ceux de deux postes de la classe, par le verrou de la ligne de la classe.
     */
    public function lockKey(): string
    {
        return 'unlock:'.hash('sha256', $this->deviceKey->value);
    }
}
