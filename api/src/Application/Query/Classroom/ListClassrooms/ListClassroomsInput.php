<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassrooms;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;

/**
 * @implements QueryInput<ClassroomsOutput>
 */
final readonly class ListClassroomsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
