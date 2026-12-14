<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms;

use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Classroom\GetClassroom\ClassroomDetailOutput;
use App\Application\Query\Classroom\ListClassroomPosts\ClassroomPostOutput;
use App\Application\Query\Classroom\PreviewClassroom\ClassroomPreviewOutput;
use App\Application\Query\Family\ChildClassroomOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les classes en JSON (schémas Classroom, ClassroomDetail, ClassroomMember, ClassroomPreview, ClassroomPost et
 * ChildClassroom du contrat).
 */
final class ClassroomJson
{
    /**
     * @return array{id: string, name: string, subjects: list<string>|null, joinCode: string, createdAt: string, childCount: int}
     */
    public static function of(ClassroomOutput $classroom): array
    {
        return [
            'id' => $classroom->id,
            'name' => $classroom->name,
            'subjects' => $classroom->subjects,
            'joinCode' => $classroom->joinCode,
            'createdAt' => JsonDate::format($classroom->createdAt),
            'childCount' => $classroom->childCount,
        ];
    }

    /**
     * @return array{id: string, name: string, subjects: list<string>|null, joinCode: string, createdAt: string, childCount: int, children: list<array{childId: string, displayName: string, level: string, joinedAt: string, hasPin: bool, pinKind: string, blocked: bool}>}
     */
    public static function detail(ClassroomDetailOutput $detail): array
    {
        return [
            ...self::of($detail->classroom),
            'children' => array_map(self::member(...), $detail->children),
        ];
    }

    /**
     * @return array{childId: string, displayName: string, level: string, joinedAt: string, hasPin: bool, pinKind: string, blocked: bool}
     */
    public static function member(ClassroomMemberOutput $member): array
    {
        return [
            'childId' => $member->childId,
            'displayName' => $member->displayName,
            'level' => $member->level,
            'joinedAt' => JsonDate::format($member->joinedAt),
            'hasPin' => $member->hasPin,
            'pinKind' => $member->pinKind,
            'blocked' => $member->blocked,
        ];
    }

    /**
     * @return array{deviceId: string, label: string, addedAt: string, lastUsedAt: ?string}
     */
    public static function post(ClassroomPostOutput $post): array
    {
        return [
            'deviceId' => $post->deviceId,
            'label' => $post->label,
            'addedAt' => JsonDate::format($post->addedAt),
            'lastUsedAt' => JsonDate::formatOrNull($post->lastUsedAt),
        ];
    }

    /**
     * @return array{name: string, subjects: list<string>|null, teacherHint: string, full: bool}
     */
    public static function preview(ClassroomPreviewOutput $preview): array
    {
        return [
            'name' => $preview->name,
            'subjects' => $preview->subjects,
            'teacherHint' => $preview->teacherHint,
            'full' => $preview->full,
        ];
    }

    /**
     * @return array{classroomId: string, name: string, subjects: list<string>|null, teacherHint: string, displayName: string, joinedAt: string, blocked: bool}
     */
    public static function childClassroom(ChildClassroomOutput $classroom): array
    {
        return [
            'classroomId' => $classroom->classroomId,
            'name' => $classroom->name,
            'subjects' => $classroom->subjects,
            'teacherHint' => $classroom->teacherHint,
            'displayName' => $classroom->displayName,
            'joinedAt' => JsonDate::format($classroom->joinedAt),
            'blocked' => $classroom->blocked,
        ];
    }
}
