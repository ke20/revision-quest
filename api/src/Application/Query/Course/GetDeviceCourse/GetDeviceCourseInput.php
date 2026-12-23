<?php

declare(strict_types=1);

namespace App\Application\Query\Course\GetDeviceCourse;

use App\Application\Bus\QueryInput;
use App\Application\Query\Course\DeviceCourseOutput;
use App\Domain\Course\CourseId;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * Le contenu d'un chapitre donné à un enfant relié à cet appareil et déverrouillé.
 *
 * @implements QueryInput<DeviceCourseOutput>
 */
final readonly class GetDeviceCourseInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
        public CourseId $courseId,
    ) {
    }
}
