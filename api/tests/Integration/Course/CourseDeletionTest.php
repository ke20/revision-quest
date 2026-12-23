<?php

declare(strict_types=1);

namespace App\Tests\Integration\Course;

use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Course\Course;
use App\Domain\Course\CourseContent;
use App\Domain\Course\CourseOrigin;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Tests\Integration\IntegrationTestCase;

/**
 * Les chapitres d'un compte supprimé : ceux de parent restent aux autres parents de leurs destinataires, les autres
 * partent avec lui.
 */
final class CourseDeletionTest extends IntegrationTestCase
{
    public function testTheChaptersOfADeletedAccount(): void
    {
        $adults = $this->service(AdultRepository::class);
        $parent = $adults->get($this->adult('parent@example.org'));
        $other = $adults->get($this->adult('autre@example.org'));
        $teacher = $adults->get($this->adult('prof@example.org', Role::Teacher));
        $shared = Child::create($parent, Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊'));
        $shared->addGuardian($other);
        $alone = Child::create($parent, Pseudo::fromString('Mia'), Level::Cp, Avatar::fromString('🐼'));
        $classroom = Classroom::create($teacher, ClassroomName::fromString('CM2 B'), null, JoinCode::fromString('ABCDEF'));
        $kept = $this->course(CourseOrigin::Family, $parent, [$shared]);
        $lost = $this->course(CourseOrigin::Family, $parent, [$alone]);
        $draft = $this->course(CourseOrigin::Family, $parent, []);
        $fromClass = $this->course(CourseOrigin::Classroom, $teacher, []);
        $fromClass->giveToClassrooms([$classroom]);
        $entityManager = $this->entityManager();
        foreach ([$shared, $alone, $classroom, $kept, $lost, $draft, $fromClass] as $entity) {
            $entityManager->persist($entity);
        }
        $entityManager->flush();

        $this->commandBus()->dispatch(new DeleteAccountInput($parent->id()));
        $this->commandBus()->dispatch(new DeleteAccountInput($teacher->id()));
        $entityManager->clear();

        $remaining = $entityManager->getRepository(Course::class)->findAll();
        self::assertSame([$kept->id()->value], array_map(static fn (Course $course): string => $course->id()->value, $remaining));
        self::assertNull($remaining[0]->author());
    }

    /**
     * @param list<Child> $children
     */
    private function course(CourseOrigin $origin, Adult $author, array $children): Course
    {
        $course = Course::write($origin, $author, Level::Cm2, Subject::Maths, CourseContent::fromJson('{"meta":{"title":"A","icon":"🍕"}}'));
        $course->giveToChildren($children, static fn (): bool => true);

        return $course;
    }
}
