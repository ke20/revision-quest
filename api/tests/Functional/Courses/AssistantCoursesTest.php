<?php

declare(strict_types=1);

namespace App\Tests\Functional\Courses;

use App\Tests\Contract\OpenApiContract;
use App\Tests\Functional\ApiTestCase;
use App\Tests\MessageWorker;
use Symfony\Component\BrowserKit\Cookie;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * L'assistant IA d'un adulte, par son jeton d'assistant : ses chapitres seulement, sans cookie ni Origin, sans aucun
 * destinataire.
 */
final class AssistantCoursesTest extends ApiTestCase
{
    use ClockSensitiveTrait;

    public function testTheAssistantReadsAndWritesTheChaptersWithoutSeeingTheChildren(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo');
        $this->call('POST', '/api/courses', self::createBody([$leo]));
        self::assertResponseStatusCodeSame(201);
        $given = $this->json()['id'];
        self::assertIsString($given);
        $token = $this->createToken();

        $this->assistant('GET', '/api/courses', $token);
        self::assertResponseIsSuccessful();
        self::assertSame([[$given, true, [], []]], array_map(static fn (array $course): array => [$course['id'], $course['editable'], $course['children'], $course['classrooms']], $this->json()));
        self::assertStringNotContainsString('Léo', (string) $this->client->getResponse()->getContent());
        $this->assistant('GET', '/api/courses?childId='.$leo, $token);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('childId', $this->json()['violations'][0]['field']);

        // un chapitre créé par l'assistant n'est donné à personne
        $this->assistant('POST', '/api/courses', $token, self::createBody([$leo]));
        self::assertResponseStatusCodeSame(400);
        self::assertSame('recipients', $this->json()['violations'][0]['field']);
        $this->assistant('POST', '/api/courses', $token, self::createBody([]));
        self::assertResponseStatusCodeSame(201);
        $created = $this->json();
        self::assertSame(['Les fractions', 1, [], [], 'p•••@example.org'], [$created['title'], $created['version'], $created['children'], $created['classrooms'], $created['authorHint']]);

        $this->assistant('GET', '/api/courses/'.$given, $token);
        self::assertResponseIsSuccessful();
        self::assertSame([[], 'Les fractions'], [$this->json()['children'], $this->json()['content']['meta']['title']]);

        $this->assistant('PUT', '/api/courses/'.$given, $token, ['baseVersion' => 1, 'content' => self::content('Les fractions, suite')]);
        self::assertResponseIsSuccessful();
        self::assertSame([2, 'Les fractions, suite', []], [$this->json()['version'], $this->json()['title'], $this->json()['children']]);
        $this->assistant('PUT', '/api/courses/'.$given, $token, ['baseVersion' => 1, 'content' => self::content()]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(['/problems/course-conflict', 2, []], [$this->json()['type'], $this->json()['current']['version'], $this->json()['current']['children']]);

        // l'adulte voit le chapitre modifié, toujours donné à Léo
        $this->call('GET', '/api/courses/'.$given);
        self::assertSame(['Les fractions, suite', [['childId' => $leo, 'name' => 'Léo']]], [$this->json()['title'], $this->json()['children']]);
    }

    public function testNoCookieIsReadOrSetAndNoOriginIsNeeded(): void
    {
        $this->signUp('parent@example.org');
        $token = $this->createToken();

        $this->assistant('POST', '/api/courses', $token, self::createBody([]));
        self::assertResponseStatusCodeSame(201);
        self::assertSame([], $this->client->getResponse()->headers->getCookies());
        $this->assistant('GET', '/api/courses', $token);
        self::assertSame([], $this->client->getResponse()->headers->getCookies());

        // avec le cookie de session en plus, le jeton seul compte : une route hors de sa portée reste fermée
        $this->assistant('GET', '/api/me', $token, keepCookies: true);
        self::assertResponseStatusCodeSame(401);
        // et un jeton refusé ne se rabat pas sur la session
        $this->assistant('GET', '/api/courses', 'rq_at_'.str_repeat('A', 43), keepCookies: true);
        self::assertResponseStatusCodeSame(401);
    }

    public function testEveryOtherRouteIsClosedToTheToken(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo');
        $this->call('POST', '/api/courses', self::createBody([]));
        $course = $this->json()['id'];
        self::assertIsString($course);
        $token = $this->createToken();

        foreach ([
            ['GET', '/api/me', null],
            ['GET', '/api/me/export', null],
            ['DELETE', '/api/me', null],
            ['GET', '/api/me/assistant-tokens', null],
            ['POST', '/api/me/assistant-tokens', ['label' => 'Autre']],
            ['GET', '/api/children', null],
            ['GET', '/api/children/'.$leo.'/progress', null],
            ['GET', '/api/classrooms', null],
            ['DELETE', '/api/courses/'.$course, null],
            ['PUT', '/api/courses/'.$course.'/recipients', ['childIds' => [$leo], 'classroomIds' => []]],
        ] as [$method, $path, $body]) {
            $this->assistant($method, $path, $token, $body);
            self::assertResponseStatusCodeSame(401, $method.' '.$path);
            self::assertSame('Bearer', $this->client->getResponse()->headers->get('WWW-Authenticate'));
        }

        // rien n'a changé : le compte, l'enfant et le chapitre sont là
        $this->call('GET', '/api/courses/'.$course);
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json()['children']);
    }

    public function testAnUnknownMalformedRevokedOrExpiredTokenIsRefused(): void
    {
        $this->signUp('parent@example.org');
        $token = $this->createToken();

        foreach (['rq_at_'.str_repeat('A', 43), 'abc', '', $token.'x'] as $wrong) {
            $this->assistant('GET', '/api/courses', $wrong);
            self::assertResponseStatusCodeSame(401, $wrong);
        }

        self::mockTime('+90 days');
        $this->assistant('GET', '/api/courses', $token);
        self::assertResponseStatusCodeSame(401);
        self::mockTime('-1 minute');

        $this->call('GET', '/api/me/assistant-tokens');
        $id = $this->json()[0]['id'];
        self::assertIsString($id);
        $this->call('DELETE', '/api/me/assistant-tokens/'.$id);
        self::assertResponseStatusCodeSame(204);
        $this->assistant('GET', '/api/courses', $token);
        self::assertResponseStatusCodeSame(401);
    }

    public function testATokenActsOnlyForItsAdult(): void
    {
        $this->signUp('parent@example.org');
        $this->call('POST', '/api/courses', self::createBody([]));
        $course = $this->json()['id'];
        self::assertIsString($course);

        $this->client->getCookieJar()->clear();
        $this->signUp('autre@example.org');
        $token = $this->createToken();

        $this->assistant('GET', '/api/courses', $token);
        self::assertSame([], $this->json());
        $this->assistant('GET', '/api/courses/'.$course, $token);
        self::assertResponseStatusCodeSame(404);
        $this->assistant('PUT', '/api/courses/'.$course, $token, ['baseVersion' => 1, 'content' => self::content('Pris')]);
        self::assertResponseStatusCodeSame(404);
    }

    public function testTheSameRulesAsTheSession(): void
    {
        // un chapitre qu'une enseignante donne à la classe de Léo : le parent le voit, sans pouvoir le modifier
        $this->signUp('maitresse@example.org', 'teacher');
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 B', 'subjects' => ['maths']]);
        $classroom = $this->json()['id'];
        $joinCode = $this->json()['joinCode'];
        self::assertIsString($classroom);
        $this->client->getCookieJar()->clear();
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo');
        $this->call('PUT', '/api/children/'.$leo.'/pin', ['pin' => '2580']);
        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $joinCode, 'displayName' => 'Léo B.']);
        self::assertResponseStatusCodeSame(201);
        $this->client->getCookieJar()->clear();
        $this->logIn('maitresse@example.org');
        $this->call('POST', '/api/courses', self::createBody([], [$classroom]));
        self::assertResponseStatusCodeSame(201);
        $course = $this->json()['id'];
        self::assertIsString($course);
        $this->client->getCookieJar()->clear();
        $this->logIn('parent@example.org');
        $token = $this->createToken();

        $this->assistant('GET', '/api/courses', $token);
        self::assertSame([[$course, false, [], []]], array_map(static fn (array $c): array => [$c['id'], $c['editable'], $c['children'], $c['classrooms']], $this->json()));
        $this->assistant('PUT', '/api/courses/'.$course, $token, ['baseVersion' => 1, 'content' => self::content('Modifié')]);
        self::assertResponseStatusCodeSame(403);

        // même limite de débit que la session : 60 écritures par heure et par adulte
        for ($i = 0; $i < 59; ++$i) {
            $this->request('POST', '/api/courses', ['level' => 'cm2', 'subject' => 'maths', 'content' => [], 'recipients' => []]);
        }
        $this->assistant('POST', '/api/courses', $token, self::createBody([]));
        self::assertResponseStatusCodeSame(429);
    }

    /**
     * Une requête de l'assistant : jeton dans `Authorization`, sans en-tête Origin, sans les cookies du navigateur
     * (sauf keepCookies), vérifiée contre le contrat.
     *
     * @param array<mixed>|null $body
     */
    private function assistant(string $method, string $path, string $token, ?array $body = null, bool $keepCookies = false): void
    {
        $jar = $this->client->getCookieJar();
        $cookies = $jar->all();
        if (!$keepCookies) {
            $jar->clear();
        }
        $this->client->request(
            $method,
            $path,
            server: ['HTTP_AUTHORIZATION' => 'Bearer '.$token, 'CONTENT_TYPE' => 'application/json', 'HTTP_ACCEPT' => 'application/json'],
            content: null === $body ? null : json_encode($body, \JSON_THROW_ON_ERROR),
        );
        MessageWorker::run(self::getContainer());
        $jar->clear();
        array_walk($cookies, static fn (Cookie $cookie) => $jar->set($cookie));
        OpenApiContract::get()->assertResponse($method, $path, $this->client->getResponse());
    }

    private function createToken(): string
    {
        $this->call('POST', '/api/me/assistant-tokens', ['label' => 'Claude']);
        self::assertResponseStatusCodeSame(201);
        $token = $this->json()['token'];
        self::assertIsString($token);

        return $token;
    }

    private function createChild(string $pseudo): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }

    /**
     * @return array<string, mixed>
     */
    private static function content(string $title = 'Les fractions'): array
    {
        return [
            'format' => 1,
            'lang' => 'fr',
            'meta' => ['title' => $title, 'description' => 'Réviser les fractions.', 'icon' => '🍕'],
            'worlds' => [[
                'id' => 'monde-1',
                'title' => 'Moitiés et quarts',
                'exercises' => [['type' => 'mcq', 'q' => 'La moitié de 8 ?', 'choices' => ['4', '2'], 'answer' => 0]],
            ]],
        ];
    }

    /**
     * @param list<string> $childIds
     * @param list<string> $classroomIds
     *
     * @return array<string, mixed>
     */
    private static function createBody(array $childIds, array $classroomIds = []): array
    {
        return ['level' => 'cm2', 'subject' => 'maths', 'content' => self::content(), 'recipients' => ['childIds' => $childIds, 'classroomIds' => $classroomIds]];
    }
}
