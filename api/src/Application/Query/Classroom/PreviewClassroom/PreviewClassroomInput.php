<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\PreviewClassroom;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\JoinCode;

/**
 * @implements QueryInput<ClassroomPreviewOutput>
 */
final readonly class PreviewClassroomInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public JoinCode $joinCode,
    ) {
    }
}
