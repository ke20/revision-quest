<?php

declare(strict_types=1);

namespace App\Tests\Functional\Classrooms;

use App\Tests\Functional\ApiTestCase;
use App\Tests\SaveExample;
use Symfony\Component\Uid\Uuid;

/**
 * Le suivi d'une classe par son enseignant (étape 8b) : chaque statut du contrat, réponses vérifiées contre oas/.
 */
final class ClassroomProgressTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';
    private const string ENGLISH = '5e/anglais/present-simple';
    private const string FRACTIONS = '5e/maths/fractions';

    public function testWithoutASession(): void
    {
        $classroom = '/api/classrooms/'.self::UNKNOWN;
        foreach ([
            $classroom.'/progress',
            $classroom.'/children/'.self::UNKNOWN.'/progress',
            $classroom.'/children/'.self::UNKNOWN.'/chapter-stats',
            // le chapitre est donné, pour que le 401 ne dépende pas de la validation de la requête
            $classroom.'/children/'.self::UNKNOWN.'/mistakes?pack='.self::ENGLISH,
        ] as $path) {
            $this->call('GET', $path);
            self::assertResponseStatusCodeSame(401, $path);
        }
    }

    public function testTheTeacherFollowsTheClassroomInItsSubjects(): void
    {
        [$classroom, $leo] = $this->englishClassroomWithLeo();
        $today = new \DateTimeImmutable('now', new \DateTimeZone('Europe/Paris'))->format('Y-m-d');
        $path = '/api/classrooms/'.$classroom;

        $this->call('GET', $path.'/progress');
        self::assertResponseIsSuccessful();
        $progress = $this->json();
        self::assertNull($progress['days']);
        self::assertSame($classroom, $progress['classroom']['id']);
        self::assertSame([[$leo, 'Léo B.', 'cm2', $today]], array_map(static fn (array $child): array => [$child['childId'], $child['displayName'], $child['level'], $child['lastPlayedOn']], $progress['children']));
        // le chapitre de maths n'est pas dans les matières de la classe
        self::assertSame([['childId' => $leo, 'pack' => self::ENGLISH, 'mistakes' => 2, 'repeatedExercises' => 1, 'answered' => 10, 'correct' => 8, 'seconds' => 300]], $progress['chapters']);
        self::assertSame([['pack' => self::ENGLISH, 'exercise' => self::UNKNOWN, 'children' => 1, 'mistakes' => 2]], $progress['missedExercises']);

        $this->call('GET', $path.'/progress?days=7');
        self::assertResponseIsSuccessful();
        self::assertSame(7, $this->json()['days']);

        $this->call('GET', $path.'/children/'.$leo.'/progress');
        self::assertResponseIsSuccessful();
        $child = $this->json();
        self::assertSame(['Léo B.', ['anglais']], [$child['member']['displayName'], $child['subjects']]);
        // le monde d'anglais de la sauvegarde, obtenu avant le rattachement : compris
        self::assertSame([[self::ENGLISH, 'monde-1', 3]], array_map(static fn (array $world): array => [$world['pack'], $world['world'], $world['stars']], $child['worlds']));
        self::assertSame([['day' => $today, 'seconds' => 300]], $child['playTime']);

        $this->call('GET', $path.'/children/'.$leo.'/chapter-stats?days=7');
        self::assertResponseIsSuccessful();
        // les 7 jours d'avant commencent avant le rattachement : pas de comparaison
        self::assertSame([[self::ENGLISH, 2, null]], array_map(static fn (array $chapter): array => [$chapter['pack'], $chapter['mistakes'], $chapter['previous']], $this->json()['chapters']));
        $this->call('GET', $path.'/children/'.$leo.'/chapter-stats');
        self::assertResponseIsSuccessful();
        self::assertNull($this->json()['days']);

        $this->call('GET', $path.'/children/'.$leo.'/mistakes?pack='.self::ENGLISH);
        self::assertResponseIsSuccessful();
        $given = array_map(static fn (array $mistake): mixed => $mistake['given'], $this->json()['mistakes']);
        sort($given);
        self::assertSame(['are', 'is'], $given);
        $this->call('GET', $path.'/children/'.$leo.'/mistakes?pack='.self::FRACTIONS.'&days=30');
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json()['mistakes']);
    }

    public function testAnInvalidQueryIsRefused(): void
    {
        [$classroom, $leo] = $this->englishClassroomWithLeo();
        $path = '/api/classrooms/'.$classroom;

        foreach ([
            $path.'/progress?days=3',
            $path.'/children/'.$leo.'/chapter-stats?days=365',
            $path.'/children/'.$leo.'/mistakes',
            $path.'/children/'.$leo.'/mistakes?pack=anglais',
            $path.'/children/'.$leo.'/mistakes?pack='.self::ENGLISH.'&before=hier',
        ] as $query) {
            $this->call('GET', $query);
            self::assertResponseStatusCodeSame(400, $query);
        }
    }

    public function testAClassroomOfAnotherAdultOrAChildOutsideTheClassroomIsNotFound(): void
    {
        [$classroom, $leo] = $this->englishClassroomWithLeo();

        // un enfant qui n'est pas dans la classe, une classe inconnue
        foreach ([
            '/api/classrooms/'.$classroom.'/children/'.self::UNKNOWN.'/progress',
            '/api/classrooms/'.$classroom.'/children/'.self::UNKNOWN.'/chapter-stats',
            '/api/classrooms/'.$classroom.'/children/'.self::UNKNOWN.'/mistakes?pack='.self::ENGLISH,
            '/api/classrooms/'.self::UNKNOWN.'/progress',
        ] as $path) {
            $this->call('GET', $path);
            self::assertResponseStatusCodeSame(404, $path);
        }

        // le parent de l'élève, un autre enseignant : la classe leur est invisible
        foreach (['parent@example.org', 'autre@example.org'] as $email) {
            'parent@example.org' === $email ? $this->logIn($email) : $this->signUp($email, 'teacher');
            foreach (['/progress', '/children/'.$leo.'/progress', '/children/'.$leo.'/chapter-stats', '/children/'.$leo.'/mistakes?pack='.self::ENGLISH] as $suffix) {
                $this->call('GET', '/api/classrooms/'.$classroom.$suffix);
                self::assertResponseStatusCodeSame(404, $email.' '.$suffix);
            }
        }
    }

    /**
     * Une classe d'anglais ; Léo y est rattaché, puis joue en anglais (deux erreurs sur le même exercice, une
     * session) et en maths. L'enseignant est connecté à la fin.
     *
     * @return array{string, string} la classe, Léo
     */
    private function englishClassroomWithLeo(): array
    {
        $this->signUp('prof@example.org', 'teacher');
        $this->call('POST', '/api/classrooms', ['name' => '5e B — anglais', 'subjects' => ['anglais']]);
        self::assertResponseStatusCodeSame(201);
        $classroom = $this->stringField('id');
        $code = $this->stringField('joinCode');

        $this->signUp('parent@example.org');
        $this->call('POST', '/api/children', ['pseudo' => 'Léo', 'level' => 'cm2', 'avatar' => '🦊']);
        $leo = $this->stringField('id');
        $this->call('PUT', '/api/children/'.$leo.'/pin', ['pin' => '2580']);
        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo B.']);
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code']]);
        self::assertResponseStatusCodeSame(201);

        // au plus tôt à la seconde du rattachement : les dates sont gardées à la seconde
        $now = gmdate('Y-m-d\TH:i:s\Z');
        $this->call('PUT', '/api/sync/'.$leo, ['baseVersion' => 0, 'data' => SaveExample::data()]);
        self::assertResponseIsSuccessful();
        $this->call('POST', '/api/children/'.$leo.'/events', ['events' => [
            $this->mistake($now, self::ENGLISH, 'are'),
            $this->mistake($now, self::ENGLISH, 'is'),
            $this->mistake($now, self::FRACTIONS, '3/4'),
            ['id' => Uuid::v4()->toRfc4122(), 'type' => 'session', 'at' => $now, 'pack' => self::ENGLISH, 'world' => 'monde-1', 'seconds' => 300, 'answered' => 10, 'correct' => 8],
            ['id' => Uuid::v4()->toRfc4122(), 'type' => 'session', 'at' => $now, 'pack' => self::FRACTIONS, 'world' => 'monde-1', 'seconds' => 600, 'answered' => 4, 'correct' => 1],
        ]]);
        self::assertResponseStatusCodeSame(202);

        $this->logIn('prof@example.org');

        return [$classroom, $leo];
    }

    private function stringField(string $field): string
    {
        $value = $this->json()[$field] ?? null;
        self::assertIsString($value);

        return $value;
    }

    /**
     * @return array<string, string>
     */
    private function mistake(string $at, string $pack, string $given): array
    {
        return ['id' => Uuid::v4()->toRfc4122(), 'type' => 'mistake', 'at' => $at, 'pack' => $pack, 'exercise' => self::UNKNOWN, 'given' => $given];
    }
}
