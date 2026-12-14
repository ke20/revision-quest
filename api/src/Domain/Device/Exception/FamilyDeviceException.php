<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

use App\Domain\Device\DeviceId;

/**
 * Un appareil familial (il porte les enfants d'une famille) ne devient pas poste de classe : il montrerait la liste de
 * la classe sur la tablette d'une famille.
 */
final class FamilyDeviceException extends \DomainException
{
    public static function withId(DeviceId $id): self
    {
        return new self(\sprintf('Device "%s" is a family device, not a class post.', $id));
    }
}
