<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Course\Course;
use App\Domain\Course\CourseContent;
use App\Domain\Course\CourseOrigin;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;

/**
 * Un chapitre écrit par un adulte : contenu, version, destinataires, droit de le modifier.
 */
final class CourseTest extends TestCase
{
    public function testTheContentIsAJsonObjectWithATitleAndAnIcon(): void
    {
        $content = CourseContent::fromJson(self::json('Les fractions'));
        self::assertSame(['Les fractions', '🍕'], [$content->title(), $content->icon()]);

        foreach (['[]', '{"meta":{"title":"Sans icône"}}', 'pas du JSON', '{"meta":{"title":"x","icon":"y"},"t":"'.str_repeat('a', CourseContent::MAX_CHARS).'"}'] as $json) {
            try {
                CourseContent::fromJson($json);
                self::fail($json);
            } catch (\InvalidArgumentException) {
                self::addToAssertionCount(1);
            }
        }
    }

    public function testTheContentHasNoNullCharacter(): void
    {
        // jsonb refuse \u0000 ; le texte « \u0000 » (barre oblique inverse échappée) reste permis
        foreach (['{"meta":{"title":"a\\u0000b","icon":"y"}}', '{"meta":{"title":"x","icon":"y"},"t":"\\\\\\u0000"}'] as $json) {
            try {
                CourseContent::fromJson($json);
                self::fail($json);
            } catch (\InvalidArgumentException $exception) {
                self::assertStringContainsString('caractère nul', $exception->getMessage());
            }
        }
        self::assertSame('a\\u0000b', CourseContent::fromJson('{"meta":{"title":"a\\\\u0000b","icon":"y"}}')->title());
    }

    public function testEachRewriteMovesTheVersionUnlessItChangedMeanwhile(): void
    {
        $course = Course::write(CourseOrigin::Family, self::adult('parent@example.org'), Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        self::assertSame(['cm2/maths/perso-'.$course->id()->value, 1, 'A'], [$course->path(), $course->version(), $course->title()]);

        self::assertTrue($course->rewrite(1, CourseContent::fromJson(self::json('B'))));
        self::assertFalse($course->rewrite(1, CourseContent::fromJson(self::json('C'))));
        self::assertSame([2, 'B'], [$course->version(), $course->title()]);
    }

    public function testParentsOfTheRecipientsChangeAFamilyChapterButNotATeacherOne(): void
    {
        $author = self::adult('parent@example.org');
        $other = self::adult('autre@example.org');
        $leo = Child::create($author, Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊'));
        $nina = Child::create($other, Pseudo::fromString('Nina'), Level::Cm2, Avatar::fromString('🐼'));
        $course = Course::write(CourseOrigin::Family, $author, Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        self::assertFalse($course->isEditableBy($other->id()));

        $course->giveToChildren([$leo, $nina], static fn (): bool => true);
        self::assertTrue($course->isEditableBy($other->id()));
        // l'autre famille retire son enfant : celui de l'auteur reste
        $course->giveToChildren([], static fn (Child $child): bool => $child->isGuardian($other->id()));
        self::assertSame([$leo], $course->children());
        self::assertFalse($course->isEditableBy($other->id()));

        $teacher = self::adult('prof@example.org', Role::Teacher);
        $classroom = Classroom::create($teacher, ClassroomName::fromString('CM2 B'), null, JoinCode::fromString('ABCDEF'));
        $membership = $classroom->addChild($leo, DisplayName::fromString('Léo B.'));
        $fromClass = Course::write(CourseOrigin::Classroom, $teacher, Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        $fromClass->giveToChildren([$leo], static fn (): bool => true);
        self::assertFalse($fromClass->isEditableBy($author->id()));
        self::assertSame($classroom, $fromClass->teacherClassroomOf([$membership]));
        self::assertNull($fromClass->teacherClassroomOf([]));
        self::assertNull($course->teacherClassroomOf([$membership]));
        self::assertTrue($fromClass->reachesChild($leo->id(), [$membership]));
        self::assertFalse($fromClass->reachesChild($leo->id(), []));
        self::assertTrue($course->reachesChild($leo->id(), []));
        self::assertFalse($course->reachesChild($nina->id(), []));
    }

    public function testATeacherChapterReachesAPupilThroughAClassOfTheAuthorWithItsSubject(): void
    {
        $parent = self::adult('parent@example.org');
        $leo = Child::create($parent, Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊'));
        $teacher = self::adult('prof@example.org', Role::Teacher);
        $other = self::adult('autre-prof@example.org', Role::Teacher);
        $maths = Classroom::create($teacher, ClassroomName::fromString('CM2 maths'), [Subject::Maths], JoinCode::fromString('ABCDEF'));
        $french = Classroom::create($teacher, ClassroomName::fromString('CM2 français'), [Subject::Francais], JoinCode::fromString('BCDEFG'));
        $elsewhere = Classroom::create($other, ClassroomName::fromString('CM2 ailleurs'), null, JoinCode::fromString('CDEFGH'));
        $inMaths = $maths->addChild($leo, DisplayName::fromString('Léo B.'));
        $inFrench = $french->addChild($leo, DisplayName::fromString('Léo B.'));
        $inElsewhere = $elsewhere->addChild($leo, DisplayName::fromString('Léo B.'));
        $course = Course::write(CourseOrigin::Classroom, $teacher, Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        $course->giveToChildren([$leo], static fn (): bool => true);

        self::assertSame([true, false, false], [$course->reachesPupilsOf($maths), $course->reachesPupilsOf($french), $course->reachesPupilsOf($elsewhere)]);
        self::assertSame($maths, $course->teacherClassroomOf([$inFrench, $inMaths]));
        // resté seulement dans une classe de l'auteur sans la matière, ou chez un autre enseignant : plus reçu
        self::assertNull($course->teacherClassroomOf([$inFrench, $inElsewhere]));
        self::assertFalse($course->reachesChild($leo->id(), [$inFrench, $inElsewhere]));
        self::assertFalse($course->isReceivedBy($leo->id(), [$inFrench]));

        $course->giveToChildren([], static fn (): bool => true);
        $course->giveToClassrooms([$maths]);
        self::assertSame($maths, $course->givenClassroomAmong([$french, $maths]));
        self::assertTrue($course->isReceivedBy($leo->id(), [$inMaths]));
        self::assertFalse($course->isReceivedBy($leo->id(), [$inFrench]));
        $family = Course::write(CourseOrigin::Family, $parent, Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        self::assertFalse($family->reachesPupilsOf($maths));
    }

    public function testAChildIsWithdrawnFromTheRecipients(): void
    {
        $author = self::adult('parent@example.org');
        $leo = Child::create($author, Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊'));
        $mia = Child::create($author, Pseudo::fromString('Mia'), Level::Cp, Avatar::fromString('🐼'));
        $course = Course::write(CourseOrigin::Family, $author, Level::Cm2, Subject::Maths, CourseContent::fromJson(self::json('A')));
        $course->giveToChildren([$leo, $mia], static fn (): bool => true);

        $course->withdrawChild($leo->id());
        self::assertSame([$mia], $course->children());
        $course->withdrawChild($leo->id());
        self::assertSame([$mia], $course->children());
    }

    private static function adult(string $email, Role $role = Role::Parent): Adult
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $adult->chooseRole($role, false);

        return $adult;
    }

    private static function json(string $title): string
    {
        return (string) json_encode(['lang' => 'fr', 'meta' => ['title' => $title, 'description' => 'd', 'icon' => '🍕'], 'worlds' => []], \JSON_UNESCAPED_UNICODE);
    }
}
