<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses;

use App\Application\Query\Course\CourseOutput;
use App\Application\Query\Course\CourseRecipientOutput;
use App\Application\Query\Course\DeviceCourseOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les chapitres en JSON, comme dans le contrat (Course, CourseDetail, DeviceCourse, DeviceCourseDetail). Le contenu,
 * gardé en texte JSON, est relu en objets : un objet vide reste un objet.
 */
final class CourseJson
{
    /**
     * @return array<string, mixed>
     */
    public static function course(CourseOutput $course): array
    {
        $json = [
            'id' => $course->id,
            'path' => $course->path,
            'level' => $course->level,
            'subject' => $course->subject,
            'title' => $course->title,
            'icon' => $course->icon,
            'version' => $course->version,
            'createdAt' => JsonDate::format($course->createdAt),
            'updatedAt' => JsonDate::format($course->updatedAt),
            'authorHint' => $course->authorHint,
            'editable' => $course->editable,
            'children' => array_map(static fn (CourseRecipientOutput $child): array => ['childId' => $child->id, 'name' => $child->name], $course->children),
            'classrooms' => array_map(static fn (CourseRecipientOutput $classroom): array => ['classroomId' => $classroom->id, 'name' => $classroom->name], $course->classrooms),
        ];
        if (null !== $course->content) {
            $json['content'] = self::content($course->content);
        }

        return $json;
    }

    /**
     * @return array<string, mixed>
     */
    public static function deviceCourse(DeviceCourseOutput $course): array
    {
        $json = [
            'id' => $course->id,
            'path' => $course->path,
            'version' => $course->version,
            'updatedAt' => JsonDate::format($course->updatedAt),
            'from' => null === $course->classroomName
                ? ['kind' => 'family', 'classroomName' => null]
                : ['kind' => 'classroom', 'classroomName' => $course->classroomName],
        ];
        if (null !== $course->content) {
            $json['content'] = self::content($course->content);
        }

        return $json;
    }

    private static function content(string $json): mixed
    {
        return json_decode($json, false, flags: \JSON_THROW_ON_ERROR);
    }
}
