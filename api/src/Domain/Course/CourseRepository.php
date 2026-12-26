<?php

declare(strict_types=1);

namespace App\Domain\Course;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Course\Exception\CourseNotFoundException;
use App\Domain\Family\ChildId;

interface CourseRepository
{
    /**
     * Le chapitre, seulement si cet adulte le voit : son auteur, un parent d'un enfant destinataire à qui il parvient
     * (Course::reachesChild()), ou un parent d'un élève d'une classe destinataire.
     *
     * @throws CourseNotFoundException inconnu ou invisible
     */
    public function getVisibleTo(CourseId $id, AdultId $adultId): Course;

    /**
     * Les chapitres que cet adulte voit (comme getVisibleTo()), du plus récemment modifié au plus ancien.
     *
     * @return list<Course>
     */
    public function findVisibleTo(AdultId $adultId): array;

    /**
     * Les chapitres donnés à cet enfant, ou à l'une de ces classes.
     *
     * @return list<Course> du plus récemment modifié au plus ancien
     */
    public function findGivenTo(ChildId $childId, ClassroomId ...$classroomIds): array;

    /**
     * @return list<Course> les chapitres écrits par cet adulte
     */
    public function findByAuthor(AdultId $adultId): array;

    /**
     * @return list<Course> les chapitres d'une famille écrits par cet adulte et donnés à cet enfant
     */
    public function findFamilyCoursesGivenBy(AdultId $authorId, ChildId $childId): array;

    public function countByAuthor(AdultId $adultId): int;

    public function add(Course $course): void;

    public function remove(Course $course): void;
}
