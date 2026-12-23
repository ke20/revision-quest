<?php

declare(strict_types=1);

namespace App\Application\Query\Course\ListDeviceCourses;

use App\Application\Bus\QueryInput;
use App\Application\Query\Course\DeviceCoursesOutput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * Les chapitres donnés à un enfant relié à cet appareil et déverrouillé, sans leur contenu.
 *
 * @implements QueryInput<DeviceCoursesOutput>
 */
final readonly class ListDeviceCoursesInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
    ) {
    }
}
