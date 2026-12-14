<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\EventId;
use App\Domain\Progress\EventType;
use App\Domain\Progress\WorldProgress;
use App\Domain\Shared\Email;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * Les événements du jeu et l'historique par monde.
 */
final class ProgressTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testAWorldKeepsItsBestResultAndItsFirstSuccess(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $world = WorldProgress::start($this->child(), '5e/maths/fractions', 'monde-1');
        $world->record(1, 0.4, false);
        self::assertNull($world->firstCompletedAt());

        self::mockTime('2026-12-07 11:00:00');
        $world->record(3, 0.8, true);
        self::mockTime('2026-12-08 09:00:00');
        // remise à zéro, puis un moins bon résultat : rien ne baisse
        $world->record(0, 0.0, false);
        $world->record(2, 0.9, true);

        self::assertSame([3, 0.9, true], [$world->stars(), $world->accuracy(), $world->isCompleted()]);
        self::assertEquals(new \DateTimeImmutable('2026-12-07 11:00:00'), $world->firstCompletedAt());
    }

    public function testEventsOfBothTypes(): void
    {
        $id = EventId::generate();
        $mistake = ChildEvent::mistake($id, $this->child(), new \DateTimeImmutable('2026-12-07 10:00:00'), '5e/maths/fractions', '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60', '3/4');
        $session = ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable('2026-12-07 10:00:00'), '5e/maths/fractions', 'monde-1', 300);

        self::assertSame([EventType::Mistake, $id, '3/4', null], [$mistake->type(), $mistake->id(), $mistake->given(), $mistake->seconds()]);
        self::assertSame([EventType::Session, 'monde-1', 300, null], [$session->type(), $session->world(), $session->seconds(), $session->exercise()]);
    }

    public function testASessionLastsAtMostFourHours(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', 'monde-1', ChildEvent::MAX_SECONDS + 1);
    }

    public function testASessionCountsItsAnsweredAndCorrectExercisesOrNeither(): void
    {
        $counted = ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', 'monde-1', 300, ChildEvent::MAX_ANSWERED, ChildEvent::MAX_ANSWERED);
        $old = ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', 'monde-1', 300);
        $none = ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', 'monde-1', 300, 0, 0);

        self::assertSame([ChildEvent::MAX_ANSWERED, ChildEvent::MAX_ANSWERED], [$counted->answered(), $counted->correct()]);
        self::assertSame([null, null], [$old->answered(), $old->correct()]);
        self::assertSame([0, 0], [$none->answered(), $none->correct()]);
    }

    /**
     * @return iterable<string, array{?int, ?int}>
     */
    public static function invalidCounts(): iterable
    {
        yield 'answered without correct' => [3, null];
        yield 'correct without answered' => [null, 3];
        yield 'negative answered' => [-1, 0];
        yield 'negative correct' => [3, -1];
        yield 'too many answered' => [ChildEvent::MAX_ANSWERED + 1, 0];
        yield 'more correct than answered' => [3, 4];
    }

    #[DataProvider('invalidCounts')]
    public function testASessionRefusesCountsThatDoNotHoldTogether(?int $answered, ?int $correct): void
    {
        $this->expectException(\InvalidArgumentException::class);
        ChildEvent::session(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', 'monde-1', 300, $answered, $correct);
    }

    public function testAGivenAnswerHasAtMost300Characters(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        ChildEvent::mistake(EventId::generate(), $this->child(), new \DateTimeImmutable(), '5e/maths/fractions', '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60', str_repeat('é', 301));
    }

    private function child(): Child
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));
        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Parent, false);

        return Child::create($adult, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }
}
