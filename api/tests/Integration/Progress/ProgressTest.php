<?php

declare(strict_types=1);

namespace App\Tests\Integration\Progress;

use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Command\Progress\RecordEvents\EventInput;
use App\Application\Command\Progress\RecordEvents\RecordEventsInput;
use App\Application\Command\Progress\RecordEvents\RecordEventsOutput;
use App\Application\Command\Sync\PutSave\PutSaveInput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Progress\ChapterStatOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\GetChildActivity\GetChildActivityInput;
use App\Application\Query\Progress\GetChildChapterStats\GetChildChapterStatsInput;
use App\Application\Query\Progress\GetChildMistakes\GetChildMistakesInput;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressHandler;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressInput;
use App\Application\Query\Progress\PreviousPeriodOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Domain\Account\AdultId;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\EventId;
use App\Domain\Progress\WorldProgress;
use App\Domain\Sync\SaveData;
use App\Tests\Integration\IntegrationTestCase;
use App\Tests\SaveExample;

/**
 * Événements, historique par monde et suivi d'un enfant, par le vrai bus, avec Doctrine et PostgreSQL.
 */
final class ProgressTest extends IntegrationTestCase
{
    private const string EXERCISE = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testAnEventAlreadyReceivedIsIgnored(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $tablet = $this->pair($parent, $leo);
        $phone = $this->pair($parent, $zoe, DeviceKey::generate());
        $mistake = $this->mistake('2026-12-07 10:00:00');
        $session = $this->session('2026-12-07 10:00:00', 300);

        self::assertEquals(new RecordEventsOutput(2, 1), $this->record($tablet, $leo, [$mistake, $session, $mistake]));
        // envoi rejoué : rien de nouveau
        self::assertEquals(new RecordEventsOutput(0, 2), $this->record($tablet, $leo, [$mistake, $session]));
        // le même id pour un autre enfant : ignoré aussi
        self::assertEquals(new RecordEventsOutput(0, 1), $this->record($phone, $zoe, [$mistake]));

        self::assertSame(2, (int) $this->entityManager()->getConnection()->fetchOne('SELECT COUNT(*) FROM child_event'));
    }

    public function testOnlyTheUnlockedChildSendsEvents(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $tablet = $this->pair($parent, $leo);
        // Zoé se relie à la même tablette : elle est déverrouillée, Léo ne l'est plus
        $this->pair($parent, $zoe, $tablet->deviceKey);

        $this->expectException(DeviceActionRefusedException::class);
        $this->record($tablet, $leo, [$this->mistake('2026-12-07 10:00:00')]);
    }

    public function testTheParentSeesMistakesByPagesAndPlayTimeByDayInParis(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $this->record($tablet, $leo, [
            $this->mistake('2026-12-06 09:00:00'),
            $this->mistake('2026-12-07 09:00:00'),
            $this->mistake('2026-12-07 10:00:00'),
            // 23 h 30 UTC le 6 : déjà le 7 à Paris
            $this->session('2026-12-06 23:30:00', 600),
            $this->session('2026-12-07 08:00:00', 300),
            $this->session('2026-12-06 08:00:00', 120),
        ]);

        $progress = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo));
        self::assertSame(['2026-12-07 10:00:00', '2026-12-07 09:00:00', '2026-12-06 09:00:00'], $this->dates($progress->mistakes));
        self::assertSame(['2026-12-07' => 900, '2026-12-06' => 120], $progress->playTime);
        self::assertNull($progress->save);

        $next = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo, new \DateTimeImmutable('2026-12-07 09:00:00')));
        self::assertSame(['2026-12-06 09:00:00'], $this->dates($next->mistakes));
        // la même date dans un autre fuseau (10 h à Paris = 9 h UTC)
        $paris = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo, new \DateTimeImmutable('2026-12-07T10:00:00+01:00')));
        self::assertSame(['2026-12-06 09:00:00'], $this->dates($paris->mistakes));

        // un autre adulte ne voit rien
        $this->expectException(ChildNotFoundException::class);
        $this->queryBus()->ask(new GetChildProgressInput($this->adult('autre@example.org'), $leo));
    }

    public function testEachChapterOverAPeriodComparedWithThePeriodBefore(): void
    {
        self::mockTime('2026-12-10 12:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $other = 'ae931ff5-fbc7-4387-8239-94f8b18750c9';
        $this->record($tablet, $leo, [
            // les 7 derniers jours : le même exercice raté 3 fois, un autre une fois
            $this->mistake('2026-12-09 10:00:00'),
            $this->mistake('2026-12-08 10:00:00'),
            $this->mistake('2026-12-04 10:00:00'),
            EventInput::mistake(EventId::generate(), new \DateTimeImmutable('2026-12-04 11:00:00'), '5e/maths/fractions', $other, '1/2'),
            $this->session('2026-12-09 10:00:00', 600, 12, 9),
            $this->session('2026-12-08 10:00:00', 300),
            // une tablette en avance d'une heure : comptée, comme dans le temps de jeu
            $this->session('2026-12-10 13:00:00', 60, 2, 2),
            // un autre chapitre, seulement cette semaine : 0 pour les jours d'avant
            EventInput::session(EventId::generate(), new \DateTimeImmutable('2026-12-09 16:00:00'), '4e/anglais/present-simple', 'monde-1', 120, 4, 3),
            // 3 décembre à 23 h 30 UTC : déjà le 4 à Paris, premier des 7 jours (4 au 10)
            $this->session('2026-12-03 23:30:00', 30),
            // les 7 jours d'avant (27/11 au 3/12 à Paris) ; le 3 à 13 h UTC est à moins de 7 × 24 h, mais plus dans les 7 jours
            $this->mistake('2026-12-03 13:00:00'),
            $this->mistake('2026-12-01 10:00:00'),
            $this->session('2026-11-27 10:00:00', 900, 10, 4),
            // avant : seulement dans tout l'historique
            $this->session('2026-11-01 10:00:00', 60, 5, 5),
        ]);

        $week = $this->queryBus()->ask(new GetChildChapterStatsInput($parent, $leo, 7));
        self::assertEquals([
            '5e/maths/fractions' => new ChapterStatOutput('5e/maths/fractions', 4, 1, 14, 11, 990, new PreviousPeriodOutput(2, 10, 4)),
            '4e/anglais/present-simple' => new ChapterStatOutput('4e/anglais/present-simple', 0, 0, 4, 3, 120, new PreviousPeriodOutput(0, 0, 0)),
        ], array_column($week->chapters, null, 'pack'));

        $all = $this->queryBus()->ask(new GetChildChapterStatsInput($parent, $leo));
        self::assertEquals([
            '5e/maths/fractions' => new ChapterStatOutput('5e/maths/fractions', 6, 1, 29, 20, 1950, null),
            '4e/anglais/present-simple' => new ChapterStatOutput('4e/anglais/present-simple', 0, 0, 4, 3, 120, null),
        ], array_column($all->chapters, null, 'pack'));

        // les erreurs d'un chapitre sur la période ; un autre chapitre n'en a pas
        self::assertCount(4, $this->queryBus()->ask(new GetChildMistakesInput($parent, $leo, '5e/maths/fractions', 7))->mistakes);
        self::assertCount(6, $this->queryBus()->ask(new GetChildMistakesInput($parent, $leo, '5e/maths/fractions'))->mistakes);
        self::assertSame([], $this->queryBus()->ask(new GetChildMistakesInput($parent, $leo, '4e/anglais/present-simple'))->mistakes);

        $this->expectException(ChildNotFoundException::class);
        $this->queryBus()->ask(new GetChildChapterStatsInput($this->adult('autre@example.org'), $leo, 7));
    }

    public function testThePlayTimeByDayOverAPeriodInParis(): void
    {
        self::mockTime('2026-12-10 12:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $this->record($tablet, $leo, [
            $this->session('2026-12-09 10:00:00', 600, 10, 8),
            $this->session('2026-12-09 15:00:00', 300),
            // 3 décembre à 23 h 30 UTC : déjà le 4 à Paris, premier des 7 jours (4 au 10)
            $this->session('2026-12-03 23:30:00', 120),
            $this->session('2026-12-03 10:00:00', 60),
            $this->mistake('2026-12-09 10:00:00'),
        ]);

        $week = $this->queryBus()->ask(new GetChildActivityInput($parent, $leo, 7));
        self::assertSame(['2026-12-04' => 120, '2026-12-09' => 900], $week->days);
        $all = $this->queryBus()->ask(new GetChildActivityInput($parent, $leo));
        self::assertSame(['2026-12-03' => 60, '2026-12-04' => 120, '2026-12-09' => 900], $all->days);
    }

    public function testAPageOfMistakesNeverCutsASecondInTwo(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        // les plus anciennes : 3 erreurs dans la même seconde, à cheval sur la fin de la première page
        $events = [$this->mistake('2026-12-07 09:00:00'), $this->mistake('2026-12-07 09:00:00'), $this->mistake('2026-12-07 09:00:00')];
        for ($i = 0; $i < GetChildProgressHandler::MISTAKES - 2; ++$i) {
            $events[] = $this->mistake('2026-12-07 10:00:00 +'.$i.' seconds');
        }
        foreach (array_chunk($events, 100) as $batch) {
            $this->record($tablet, $leo, $batch);
        }

        $first = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo))->mistakes;
        self::assertCount(GetChildProgressHandler::MISTAKES - 2, $first);
        $next = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo, $first[\count($first) - 1]->occurredAt))->mistakes;
        self::assertSame(array_fill(0, 3, '2026-12-07 09:00:00'), $this->dates($next));
    }

    public function testAPackPathOfTheLongestLengthTheContractAllowsIsStored(): void
    {
        $pack = str_repeat('a', 30).'/'.str_repeat('b', 30).'/'.str_repeat('c', 60).'/'.str_repeat('d', 30);
        self::assertSame(ChildEvent::PACK_MAX_LENGTH, \strlen($pack));
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);

        $mistake = EventInput::mistake(EventId::generate(), new \DateTimeImmutable('2026-12-07 10:00:00'), $pack, self::EXERCISE, '3/4');
        self::assertEquals(new RecordEventsOutput(1, 0), $this->record($tablet, $leo, [$mistake]));
        $save = SaveExample::data();
        $save['state']['packs'] = [$pack => ['worlds' => ['1' => ['stars' => 3, 'accuracy' => 1, 'completed' => true]], 'lastPlayed' => 1765100500000]];
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 0, SaveData::fromJson((string) json_encode($save))));

        $this->entityManager()->clear();
        self::assertSame([$pack], array_map(static fn (WorldRecordOutput $world): string => $world->pack, $this->queryBus()->ask(new GetChildProgressInput($parent, $leo))->worlds));
    }

    public function testTheWorldHistoryStopsAtItsLimitButKnownWorldsStillImprove(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        // 21 chapitres de 100 mondes : 100 de plus que la limite
        $save = SaveExample::data();
        $save['state']['packs'] = [];
        for ($p = 0; $p < 21; ++$p) {
            $worlds = [];
            for ($w = 1; $w <= 100; ++$w) {
                $worlds['m-'.$w] = ['stars' => 1, 'accuracy' => 0.5, 'completed' => false];
            }
            $save['state']['packs']['5e/maths/chapitre-'.$p] = ['worlds' => $worlds, 'lastPlayed' => 1765100500000];
        }
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 0, SaveData::fromJson((string) json_encode($save))));
        self::assertSame(WorldProgress::MAX_PER_CHILD, $this->worldCount());

        // un monde connu s'améliore encore ; un nouveau reste ignoré
        $save['state']['packs']['5e/maths/chapitre-0']['worlds']['m-1'] = ['stars' => 4, 'accuracy' => 0.9, 'completed' => true];
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 1, SaveData::fromJson((string) json_encode($save))));
        self::assertSame(WorldProgress::MAX_PER_CHILD, $this->worldCount());
        self::assertSame(4, (int) $this->entityManager()->getConnection()->fetchOne("SELECT stars FROM world_progress WHERE pack = '5e/maths/chapitre-0' AND world = 'm-1'"));
    }

    public function testTheWorldHistoryKeepsTheBestResultAfterAReset(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 0, SaveData::fromJson(SaveExample::json())));

        // remise à zéro dans le jeu : plus aucun chapitre dans la sauvegarde
        self::mockTime('2026-12-07 10:05:00');
        $reset = SaveExample::data();
        $reset['state']['packs'] = new \stdClass();
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 1, SaveData::fromJson((string) json_encode($reset))));

        $this->entityManager()->clear();
        $worlds = $this->queryBus()->ask(new GetChildProgressInput($parent, $leo))->worlds;
        self::assertEquals([
            new WorldRecordOutput('5e/anglais/present-simple', 'monde-1', 3, 0.85, true, new \DateTimeImmutable('2026-12-07 10:00:00'), new \DateTimeImmutable('2026-12-07 10:00:00')),
        ], $worlds);
    }

    public function testTheExportHoldsTheHistoryAndTheEventsAndDeletingTheChildDeletesThem(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $this->commandBus()->dispatch(new PutSaveInput($tablet->deviceKey, $leo, 0, SaveData::fromJson(SaveExample::json())));
        $this->record($tablet, $leo, [$this->session('2026-12-07 08:00:00', 300), $this->mistake('2026-12-07 07:00:00')]);

        $exported = $this->queryBus()->ask(new ExportInput($parent))->children[0];
        self::assertSame(['monde-1'], array_map(static fn (WorldRecordOutput $world): string => $world->world, $exported->worlds));
        self::assertSame(['mistake', 'session'], array_map(static fn (EventOutput $event): string => $event->type, $exported->events));

        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $leo));
        $connection = $this->entityManager()->getConnection();
        self::assertSame([0, 0], [(int) $connection->fetchOne('SELECT COUNT(*) FROM child_event'), (int) $connection->fetchOne('SELECT COUNT(*) FROM world_progress')]);
    }

    /**
     * @param list<EventInput> $events
     */
    private function record(PairedDeviceOutput $device, ChildId $childId, array $events): RecordEventsOutput
    {
        return $this->commandBus()->dispatch(new RecordEventsInput($device->deviceKey, $childId, $events));
    }

    private function mistake(string $at): EventInput
    {
        return EventInput::mistake(EventId::generate(), new \DateTimeImmutable($at), '5e/maths/fractions', self::EXERCISE, '3/4');
    }

    private function session(string $at, int $seconds, ?int $answered = null, ?int $correct = null): EventInput
    {
        return EventInput::session(EventId::generate(), new \DateTimeImmutable($at), '5e/maths/fractions', 'monde-1', $seconds, $answered, $correct);
    }

    /**
     * @phpstan-impure relu en base à chaque appel
     */
    private function worldCount(): int
    {
        return (int) $this->entityManager()->getConnection()->fetchOne('SELECT COUNT(*) FROM world_progress');
    }

    /**
     * @param list<EventOutput> $events
     *
     * @return list<string>
     */
    private function dates(array $events): array
    {
        return array_map(static fn (EventOutput $event): string => $event->occurredAt->format('Y-m-d H:i:s'), $events);
    }

    public function testTheChapterStatsKeepTheMostRecentChapters(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $events = [];
        for ($i = 0; $i <= ChildEvent::MAX_CHAPTERS_IN_STATS; ++$i) {
            // le chapitre 0 est le plus ancien
            $events[] = EventInput::mistake(EventId::generate(), new \DateTimeImmutable('2026-06-01')->modify('+'.$i.' hours'), \sprintf('5e/maths/chapitre-%03d', $i), self::EXERCISE, '3/4');
        }
        $this->record($tablet, $leo, $events);

        $chapters = array_map(static fn (ChapterStatOutput $chapter): string => $chapter->pack, $this->queryBus()->ask(new GetChildChapterStatsInput($parent, $leo))->chapters);

        self::assertCount(ChildEvent::MAX_CHAPTERS_IN_STATS, $chapters);
        self::assertNotContains('5e/maths/chapitre-000', $chapters);
        self::assertContains('5e/maths/chapitre-300', $chapters);
    }

    public function testAnEventDatedBeforeTheChildIsIgnored(): void
    {
        self::mockTime('2026-12-10 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $leo, '2580'));
        $tablet = $this->pair($parent, $leo);

        // la veille de la création compte encore (décalage d'horloge), pas avant
        $output = $this->record($tablet, $leo, [$this->mistake('2026-12-09 11:00:00'), $this->mistake('2026-12-09 09:00:00'), $this->session('1990-01-01 08:00:00', 60)]);

        self::assertEquals(new RecordEventsOutput(accepted: 1, duplicates: 0, ignored: 2), $output);
    }

    private function createChild(AdultId $parent, string $pseudo): ChildId
    {
        $childId = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $childId, '2580'));
        // profil créé bien avant les événements des tests (un événement daté d'avant l'enfant est ignoré)
        $this->entityManager()->getConnection()->executeStatement("UPDATE child SET created_at = '2020-01-01' WHERE id = ?", [$childId->value]);
        $this->entityManager()->clear();

        return $childId;
    }

    private function pair(AdultId $parent, ChildId $childId, ?DeviceKey $deviceKey = null): PairedDeviceOutput
    {
        $code = $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $childId))->code;

        return $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code, $deviceKey))->paired ?? self::fail('The device is not paired.');
    }
}
