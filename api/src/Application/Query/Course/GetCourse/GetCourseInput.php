<?php

declare(strict_types=1);

namespace App\Application\Query\Course\GetCourse;

use App\Application\Bus\QueryInput;
use App\Application\Query\Course\CourseOutput;
use App\Domain\Account\AdultId;
use App\Domain\Course\CourseId;

/**
 * Un chapitre et son contenu, pour un adulte qui le voit.
 *
 * @implements QueryInput<CourseOutput>
 */
final readonly class GetCourseInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public CourseId $courseId,
    ) {
    }
}
