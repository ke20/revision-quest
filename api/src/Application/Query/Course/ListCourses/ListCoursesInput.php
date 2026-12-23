<?php

declare(strict_types=1);

namespace App\Application\Query\Course\ListCourses;

use App\Application\Bus\QueryInput;
use App\Application\Query\Course\CoursesOutput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * Les chapitres que voit un adulte ; avec $childId, seulement ceux donnés à cet enfant (un de ses enfants) ou à ses
 * classes.
 *
 * @implements QueryInput<CoursesOutput>
 */
final readonly class ListCoursesInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ?ChildId $childId = null,
    ) {
    }
}
