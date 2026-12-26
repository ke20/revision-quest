<?php

declare(strict_types=1);

namespace App\Tests\Functional\Courses;

use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\Subject;
use App\Domain\Course\Course;
use App\Domain\Course\CourseContent;
use App\Domain\Course\CourseOrigin;
use App\Domain\Family\Level;
use App\Domain\Shared\Email;
use App\Tests\Functional\ApiTestCase;
use Doctrine\ORM\EntityManagerInterface;

final class CoursesTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    private string $joinCode = '';

    public function testWithoutASessionOrADeviceKey(): void
    {
        foreach ([
            ['GET', '/api/courses', null],
            ['POST', '/api/courses', $this->createBody([])],
            ['GET', '/api/courses/'.self::UNKNOWN, null],
            ['PUT', '/api/courses/'.self::UNKNOWN, ['baseVersion' => 1, 'content' => self::content()]],
            ['DELETE', '/api/courses/'.self::UNKNOWN, null],
            ['PUT', '/api/courses/'.self::UNKNOWN.'/recipients', ['childIds' => [], 'classroomIds' => []]],
            ['GET', '/api/devices/me/children/'.self::UNKNOWN.'/courses', null],
            ['GET', '/api/devices/me/children/'.self::UNKNOWN.'/courses/'.self::UNKNOWN, null],
        ] as [$method, $path, $body]) {
            $this->call($method, $path, $body);
            self::assertResponseStatusCodeSame(401, $method.' '.$path);
        }
    }

    public function testAParentWritesAChapterAndGivesItToTheirChild(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $mia = $this->createChild('Mia', 'cp');

        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        self::assertResponseStatusCodeSame(201);
        self::assertStringContainsString('no-store', (string) $this->client->getResponse()->headers->get('Cache-Control'));
        $course = $this->json();
        $id = $course['id'];
        self::assertIsString($id);
        self::assertSame(
            ['cm2/maths/perso-'.$id, 'cm2', 'maths', 'Les fractions', '🍕', 1, 'p•••@example.org', true, [['childId' => $leo, 'name' => 'Léo']], []],
            [$course['path'], $course['level'], $course['subject'], $course['title'], $course['icon'], $course['version'], $course['authorHint'], $course['editable'], $course['children'], $course['classrooms']],
        );
        // le contenu revient tel quel : un objet vide reste un objet
        self::assertStringContainsString('"extra":{}', (string) $this->client->getResponse()->getContent());

        $this->call('GET', '/api/courses');
        self::assertResponseIsSuccessful();
        self::assertSame([$id], array_column($this->json(), 'id'));
        self::assertArrayNotHasKey('content', $this->json()[0]);
        $this->call('GET', '/api/courses?childId='.$mia);
        self::assertSame([], $this->json());
        $this->call('GET', '/api/courses?childId='.$leo);
        self::assertSame([$id], array_column($this->json(), 'id'));
        $this->call('GET', '/api/courses?childId=abc');
        self::assertResponseStatusCodeSame(400);
        $this->call('GET', '/api/courses?childId='.self::UNKNOWN);
        self::assertResponseStatusCodeSame(404);

        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseIsSuccessful();
        self::assertSame('Les fractions', $this->json()['content']['meta']['title']);
        self::assertSame(1, $this->json()['content']['format']);

        $changed = self::content('Les fractions, suite');
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => $changed]);
        self::assertResponseIsSuccessful();
        self::assertSame([2, 'Les fractions, suite'], [$this->json()['version'], $this->json()['title']]);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => self::content('Perdu')]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(['/problems/course-conflict', 2, 'Les fractions, suite'], [$this->json()['type'], $this->json()['current']['version'], $this->json()['current']['content']['meta']['title']]);

        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$mia], 'classroomIds' => []]);
        self::assertResponseIsSuccessful();
        self::assertSame([['childId' => $mia, 'name' => 'Mia']], $this->json()['children']);
        self::assertArrayNotHasKey('content', $this->json());

        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        self::assertSame([[$id, 'Les fractions, suite']], array_map(static fn (array $course): array => [$course['id'], $course['content']['meta']['title']], $this->json()['courses']));

        $this->call('DELETE', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 2, 'content' => $changed]);
        self::assertResponseStatusCodeSame(404);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(404);
    }

    public function testInvalidChaptersAndRecipients(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');

        $noWorld = self::content();
        $noWorld['worlds'] = [];
        $unknownKey = self::content();
        $unknownKey['script'] = 'alert(1)';
        $noFormat = self::content();
        unset($noFormat['format']);
        $newerFormat = ['format' => 2, ...$noFormat];
        $nul = self::content("Les fractions\0");
        $tooBig = self::content();
        $tooBig['documents'] = [['id' => 1, 'text' => str_repeat('a', CourseContent::MAX_CHARS)]];
        foreach ([
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $noWorld, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content.worlds'],
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $unknownKey, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content'],
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $tooBig, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content'],
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $nul, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content'],
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $noFormat, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content'],
            [['level' => 'cm2', 'subject' => 'maths', 'content' => $newerFormat, 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'content.format'],
            [['level' => 'cm2', 'subject' => 'cuisine', 'content' => self::content(), 'recipients' => ['childIds' => [], 'classroomIds' => []]], 'subject'],
            [$this->createBody([self::UNKNOWN]), 'recipients.childIds'],
            [$this->createBody([$leo], [self::UNKNOWN]), 'recipients.classroomIds'],
        ] as [$body, $field]) {
            $this->call('POST', '/api/courses', $body);
            self::assertResponseStatusCodeSame(400, $field);
            self::assertContains($field, array_column($this->json()['violations'], 'field'));
        }

        $this->call('POST', '/api/courses', 'level=cm2', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => $noWorld]);
        self::assertResponseStatusCodeSame(400);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => $nul]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame([['field' => 'content', 'message' => 'Le chapitre ne doit pas contenir de caractère nul (\\u0000).']], $this->json()['violations']);
        $this->call('PUT', '/api/courses/'.$id, 'x', 'text/plain');
        self::assertResponseStatusCodeSame(415);

        // un nom de clé qui commence par \u0000 ne se décode pas en objet PHP : 400, comme dans une valeur
        $nulKey = self::content();
        $nulKey['worlds'][0]['exercises'][0]["\0x"] = 1;
        $this->call('POST', '/api/courses', ['level' => 'cm2', 'subject' => 'maths', 'content' => $nulKey, 'recipients' => ['childIds' => [], 'classroomIds' => []]]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame([['field' => 'content', 'message' => CourseContent::NUL_MESSAGE]], $this->json()['violations']);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => $nulKey]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame([['field' => 'content', 'message' => CourseContent::NUL_MESSAGE]], $this->json()['violations']);
        $this->call('POST', '/api/courses', ['level' => 'cm2', 'subject' => 'maths', 'content' => self::content(), 'recipients' => ['childIds' => [], 'classroomIds' => [], "\0x" => 1]]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('(corps)', $this->json()['violations'][0]['field']);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [["\0x" => 1]], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('(corps)', $this->json()['violations'][0]['field']);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => ['abc'], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(400);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', 'x', 'text/plain');
        self::assertResponseStatusCodeSame(415);
    }

    public function testAnAccountWithoutRoleWritesNoChapter(): void
    {
        $this->logIn('nouveau@example.org');
        $this->call('POST', '/api/courses', $this->createBody([]));
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);

        $this->call('PATCH', '/api/me', ['privacyAccepted' => true]);
        $this->call('POST', '/api/courses', $this->createBody([]));
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);
    }

    public function testCoParentsShareTheChapterAndOtherFamiliesDoNotSeeIt(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('POST', '/api/children/'.$leo.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->client->getCookieJar()->clear();
        $this->signUp('mamie@example.org');
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        self::assertResponseIsSuccessful();
        $this->call('GET', '/api/courses');
        self::assertSame([[$id, true, 'p•••@example.org']], array_map(static fn (array $course): array => [$course['id'], $course['editable'], $course['authorHint']], $this->json()));
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => self::content('Par mamie')]);
        self::assertResponseIsSuccessful();
        // l'export de mamie n'a que les chapitres qu'elle a écrits
        $this->call('GET', '/api/me/export');
        self::assertSame([], $this->json()['courses']);
        // l'enfant d'une autre famille de mamie reste à l'écart, ceux de l'auteur restent
        $nina = $this->createChild('Nina', 'cm2');
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$leo, $nina], 'classroomIds' => []]);
        self::assertSame([$leo, $nina], array_column($this->json()['children'], 'childId'));

        $this->client->getCookieJar()->clear();
        $this->signUp('autre@example.org');
        $this->call('GET', '/api/courses');
        self::assertSame([], $this->json());
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 2, 'content' => self::content()]);
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);

        // le compte de l'auteur supprimé : le chapitre reste à mamie, sans auteur
        $this->client->getCookieJar()->clear();
        $this->logIn('parent@example.org');
        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();
        $this->client->getCookieJar()->clear();
        $this->logIn('mamie@example.org');
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseIsSuccessful();
        self::assertSame([null, true], [$this->json()['authorHint'], $this->json()['editable']]);
    }

    public function testATeacherGivesAChapterToTheClassAndParentsReadIt(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo('maths');

        $this->call('POST', '/api/courses', $this->createBody([], [$classroom], 'francais'));
        self::assertResponseStatusCodeSame(400);
        self::assertSame('recipients.classroomIds', $this->json()['violations'][0]['field']);
        $this->call('POST', '/api/courses', $this->createBody([], [$classroom]));
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);
        self::assertSame([[], [['classroomId' => $classroom, 'name' => 'CM2 B']]], [$this->json()['children'], $this->json()['classrooms']]);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$leo], 'classroomIds' => []]);
        self::assertSame([['childId' => $leo, 'name' => 'Léo B.']], $this->json()['children']);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [], 'classroomIds' => [$classroom]]);
        self::assertResponseIsSuccessful();

        $this->logIn('parent@example.org');
        $this->call('GET', '/api/courses?childId='.$leo);
        self::assertSame([[$id, false, 'm•••@example.org', [['classroomId' => $classroom, 'name' => 'CM2 B']]]], array_map(
            static fn (array $course): array => [$course['id'], $course['editable'], $course['authorHint'], $course['classrooms']],
            $this->json(),
        ));
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseIsSuccessful();
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => self::content()]);
        self::assertResponseStatusCodeSame(403);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$leo], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(403);
        $this->call('DELETE', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(403);
    }

    public function testTheGameReceivesTheChaptersOfTheChild(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo('maths');
        $this->call('POST', '/api/courses', $this->createBody([], [$classroom]));
        $fromClass = $this->json()['id'];
        self::assertIsString($fromClass);

        $this->logIn('parent@example.org');
        $this->call('POST', '/api/courses', $this->createBody([$leo], [], 'francais'));
        $fromFamily = $this->json()['id'];
        self::assertIsString($fromFamily);
        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code'], 'shared' => false]);
        self::assertResponseStatusCodeSame(201);

        $courses = '/api/devices/me/children/'.$leo.'/courses';
        $this->call('GET', $courses);
        self::assertResponseIsSuccessful();
        self::assertEqualsCanonicalizing(
            [[$fromFamily, 'family', null], [$fromClass, 'classroom', 'CM2 B']],
            array_map(static fn (array $course): array => [$course['id'], $course['from']['kind'], $course['from']['classroomName']], $this->json()),
        );
        self::assertArrayNotHasKey('content', $this->json()[0]);
        $this->call('GET', $courses.'/'.$fromFamily);
        self::assertResponseIsSuccessful();
        self::assertSame(['cm2/francais/perso-'.$fromFamily, 'Les fractions'], [$this->json()['path'], $this->json()['content']['meta']['title']]);
        $this->call('GET', $courses.'/'.self::UNKNOWN);
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/devices/me/children/'.self::UNKNOWN.'/courses');
        self::assertResponseStatusCodeSame(403);
        $this->call('GET', '/api/devices/me/children/'.self::UNKNOWN.'/courses/'.$fromClass);
        self::assertResponseStatusCodeSame(403);

        // un poste de classe : seulement les chapitres de l'enseignant
        $this->client->getCookieJar()->clear();
        $this->logIn('maitresse@example.org');
        $this->call('POST', '/api/classrooms/'.$classroom.'/post-codes');
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/class-posts', ['postCode' => $this->json()['code']]);
        self::assertResponseStatusCodeSame(201);
        $this->call('GET', $courses);
        self::assertResponseStatusCodeSame(403);
        $this->call('POST', '/api/devices/me/classrooms/'.$classroom.'/children/'.$leo.'/unlock', ['pin' => '2580']);
        self::assertResponseIsSuccessful();
        $this->call('GET', $courses);
        self::assertSame([$fromClass], array_column($this->json(), 'id'));
        $this->call('GET', $courses.'/'.$fromFamily);
        self::assertResponseStatusCodeSame(404);
    }

    public function testACoParentWhoRemovesTheirChildrenNoLongerSeesTheChapter(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('POST', '/api/children/'.$leo.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->client->getCookieJar()->clear();
        $this->signUp('mamie@example.org');
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        // enregistré, mais le chapitre n'est plus visible pour mamie : 204
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(204);
        self::assertSame('', $this->client->getResponse()->getContent());
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);

        $this->logIn('parent@example.org');
        $this->call('GET', '/api/courses/'.$id);
        self::assertSame([], $this->json()['children']);
    }

    public function testAParentWhoLeavesAChildNoLongerGivesItTheirChapters(): void
    {
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);
        $this->call('POST', '/api/children/'.$leo.'/invitations', ['email' => 'mamie@example.org']);
        $invitation = $this->json()['id'];
        self::assertIsString($invitation);

        $this->client->getCookieJar()->clear();
        $this->signUp('mamie@example.org');
        $this->call('POST', '/api/invitations/'.$invitation.'/accept');
        $this->pairFamilyDevice($leo);
        $courses = '/api/devices/me/children/'.$leo.'/courses';
        $this->call('GET', $courses);
        self::assertSame([$id], array_column($this->json(), 'id'));

        $this->logIn('parent@example.org');
        $this->call('DELETE', '/api/children/'.$leo.'/guardians/me');
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', $courses);
        self::assertSame([], $this->json());
        // l'ancien parent garde son chapitre, mais ne le donne plus à Léo
        $this->call('GET', '/api/courses');
        self::assertSame([[$id, []]], array_map(static fn (array $course): array => [$course['id'], $course['children']], $this->json()));
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => self::content('Après le départ')]);
        self::assertResponseIsSuccessful();
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$leo], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(400);
        $this->call('GET', $courses);
        self::assertSame([], $this->json());
    }

    public function testTheRoleIsFixedOnceAChapterIsWritten(): void
    {
        $this->signUp('parent@example.org');
        $this->call('POST', '/api/courses', $this->createBody([]));
        self::assertResponseStatusCodeSame(201);

        $this->call('PUT', '/api/me/role', ['role' => 'teacher']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/role-locked', $this->json()['type']);
    }

    public function testAParentNoLongerSeesATeacherChapterOnceTheChildLeftTheClass(): void
    {
        [$classroom, $leo] = $this->classroomWithLeo('maths');
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);

        $this->logIn('parent@example.org');
        $this->call('GET', '/api/courses');
        self::assertSame([$id], array_column($this->json(), 'id'));
        $this->call('DELETE', '/api/children/'.$leo.'/classrooms/'.$classroom);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/courses');
        self::assertSame([], $this->json());
        $this->call('GET', '/api/courses?childId='.$leo);
        self::assertSame([], $this->json());
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);
    }

    public function testATeacherChapterGivenToAPupilAlone(): void
    {
        [$first, $leo] = $this->classroomWithLeo('maths');
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 C', 'subjects' => ['maths']]);
        $second = $this->json()['id'];
        self::assertIsString($second);
        $secondCode = $this->json()['joinCode'];
        self::assertIsString($secondCode);
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 F', 'subjects' => ['francais']]);
        $frenchCode = $this->json()['joinCode'];
        self::assertIsString($frenchCode);
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);

        $this->logIn('parent@example.org');
        foreach ([$secondCode, $frenchCode] as $code) {
            $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo B.']);
            self::assertResponseStatusCodeSame(201);
        }
        $this->pairFamilyDevice($leo);
        $family = $this->client->getCookieJar()->get('rq_device', '/api');
        self::assertNotNull($family);
        $courses = '/api/devices/me/children/'.$leo.'/courses';
        $this->call('GET', $courses);
        // donné par l'enseignant : le nom d'une de ses classes où est l'élève
        self::assertSame([[$id, 'classroom']], array_map(static fn (array $course): array => [$course['id'], $course['from']['kind']], $this->json()));
        self::assertContains($this->json()[0]['from']['classroomName'], ['CM2 B', 'CM2 C']);

        // le poste d'une autre classe du même enseignant
        $this->client->getCookieJar()->expire('rq_device', '/api');
        $this->logIn('maitresse@example.org');
        $this->call('POST', '/api/classrooms/'.$second.'/post-codes');
        $this->call('POST', '/api/devices/class-posts', ['postCode' => $this->json()['code']]);
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/me/classrooms/'.$second.'/children/'.$leo.'/unlock', ['pin' => '2580']);
        self::assertResponseIsSuccessful();
        $this->call('GET', $courses);
        self::assertSame([[$id, 'classroom', 'CM2 C']], array_map(static fn (array $course): array => [$course['id'], $course['from']['kind'], $course['from']['classroomName']], $this->json()));

        // l'élève reste seulement dans une classe de l'enseignant sans la matière : l'appareil familial ne le reçoit
        // plus, son parent ne le voit plus
        foreach ([$first, $second] as $classroom) {
            $this->call('DELETE', '/api/classrooms/'.$classroom.'/children/'.$leo);
            self::assertResponseStatusCodeSame(204);
        }
        $this->client->getCookieJar()->set($family);
        $this->call('GET', $courses);
        self::assertSame([], $this->json());
        $this->call('GET', $courses.'/'.$id);
        self::assertResponseStatusCodeSame(404);
        $this->logIn('parent@example.org');
        $this->call('GET', '/api/courses');
        self::assertSame([], $this->json());
    }

    public function testATeacherNamesOnlyThePupilsOfAClassWithTheSubject(): void
    {
        [$maths, $leo] = $this->classroomWithLeo('maths');
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 F', 'subjects' => ['francais']]);
        $frenchCode = $this->json()['joinCode'];
        self::assertIsString($frenchCode);
        $this->call('POST', '/api/courses', $this->createBody([$leo]));
        $id = $this->json()['id'];
        self::assertIsString($id);
        self::assertSame([['childId' => $leo, 'name' => 'Léo B.']], $this->json()['children']);

        $this->logIn('parent@example.org');
        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $frenchCode, 'displayName' => 'Léo B.']);
        self::assertResponseStatusCodeSame(201);
        $this->pairFamilyDevice($leo);
        $family = $this->client->getCookieJar()->get('rq_device', '/api');
        self::assertNotNull($family);
        $courses = '/api/devices/me/children/'.$leo.'/courses';
        $this->call('GET', $courses);
        self::assertSame([$id], array_column($this->json(), 'id'));
        $this->call('GET', '/api/courses?childId='.$leo);
        self::assertSame([$id], array_column($this->json(), 'id'));

        // Léo quitte la classe de maths, reste dans celle de français : l'enseignant ne le nomme plus, et enregistre
        // les destinataires qu'il voit
        $this->logIn('maitresse@example.org');
        $this->call('DELETE', '/api/classrooms/'.$maths.'/children/'.$leo);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', '/api/courses/'.$id);
        self::assertSame([], $this->json()['children']);
        $this->call('GET', '/api/courses');
        self::assertSame([[]], array_column($this->json(), 'children'));

        // le chapitre ne parvient plus à Léo, et son parent ne le voit plus
        // la session de l'enseignante, reprise ensuite (les liens de connexion par adresse sont limités)
        $teacher = $this->client->getCookieJar()->get('MOCKSESSID');
        self::assertNotNull($teacher);
        $this->client->getCookieJar()->set($family);
        $this->call('GET', $courses);
        self::assertSame([], $this->json());
        $this->client->getCookieJar()->expire('MOCKSESSID');
        $this->logIn('parent@example.org');
        foreach (['/api/courses', '/api/courses?childId='.$leo] as $path) {
            $this->call('GET', $path);
            self::assertSame([], $this->json(), $path);
        }
        $this->call('GET', '/api/courses/'.$id);
        self::assertResponseStatusCodeSame(404);

        $this->client->getCookieJar()->set($teacher);
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [], 'classroomIds' => []]);
        self::assertResponseIsSuccessful();
        $this->call('PUT', '/api/courses/'.$id.'/recipients', ['childIds' => [$leo], 'classroomIds' => []]);
        self::assertResponseStatusCodeSame(400);
    }

    public function testLimits(): void
    {
        $this->signUp('parent@example.org');
        $adult = self::getContainer()->get(AdultRepository::class)->findByEmail(Email::fromString('parent@example.org'));
        self::assertNotNull($adult);
        $entityManager = self::getContainer()->get(EntityManagerInterface::class);
        for ($i = 0; $i < Course::MAX_PER_AUTHOR; ++$i) {
            $entityManager->persist(Course::write(CourseOrigin::Family, $adult, Level::Cm2, Subject::Maths, CourseContent::fromJson((string) json_encode(self::content()))));
        }
        $entityManager->flush();
        $this->call('POST', '/api/courses', $this->createBody([]));
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-courses', $this->json()['type']);

        for ($i = 1; $i < 60; ++$i) {
            $this->request('POST', '/api/courses', $this->createBody([]));
        }
        $this->call('POST', '/api/courses', $this->createBody([]));
        self::assertResponseStatusCodeSame(429);
        $id = $this->createdId($entityManager);
        $this->call('PUT', '/api/courses/'.$id, ['baseVersion' => 1, 'content' => self::content()]);
        self::assertResponseStatusCodeSame(429);

        $leo = $this->createChild('Léo', 'cm2');
        $this->call('POST', '/api/children/'.$leo.'/pairing-codes');
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code'], 'shared' => false]);
        for ($i = 0; $i < 60; ++$i) {
            $this->request('GET', '/api/devices/me/children/'.$leo.'/courses');
        }
        $this->call('GET', '/api/devices/me/children/'.$leo.'/courses');
        self::assertResponseStatusCodeSame(429);
        // le contenu a sa propre limite : la liste à sa limite ne bloque pas le premier chargement
        $this->call('GET', '/api/devices/me/children/'.$leo.'/courses/'.$id);
        self::assertResponseStatusCodeSame(404);
        for ($i = 1; $i < 300; ++$i) {
            $this->request('GET', '/api/devices/me/children/'.$leo.'/courses/'.$id);
        }
        $this->call('GET', '/api/devices/me/children/'.$leo.'/courses/'.$id);
        self::assertResponseStatusCodeSame(429);
    }

    /**
     * Un contenu de chapitre valide, avec un objet vide (qui doit rester un objet).
     *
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
                'exercises' => [['type' => 'mcq', 'q' => 'La moitié de 8 ?', 'choices' => ['4', '2'], 'answer' => 0, 'extra' => new \stdClass()]],
            ]],
        ];
    }

    /**
     * @param list<string> $childIds
     * @param list<string> $classroomIds
     *
     * @return array<string, mixed>
     */
    private function createBody(array $childIds, array $classroomIds = [], string $subject = 'maths'): array
    {
        return ['level' => 'cm2', 'subject' => $subject, 'content' => self::content(), 'recipients' => ['childIds' => $childIds, 'classroomIds' => $classroomIds]];
    }

    private function createChild(string $pseudo, string $level): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => $level, 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);
        $id = $this->json()['id'];
        self::assertIsString($id);

        return $id;
    }

    /**
     * Une classe de l'enseignante (`maitresse@`), où le parent a rattaché Léo (code 2580) ; l'enseignante est
     * connectée à la fin.
     *
     * @return array{string, string}
     */
    private function classroomWithLeo(string $subject): array
    {
        $this->signUp('maitresse@example.org', 'teacher');
        $this->call('POST', '/api/classrooms', ['name' => 'CM2 B', 'subjects' => [$subject]]);
        self::assertResponseStatusCodeSame(201);
        $classroom = $this->json()['id'];
        self::assertIsString($classroom);
        $joinCode = $this->json()['joinCode'];
        self::assertIsString($joinCode);
        $this->joinCode = $joinCode;

        $this->client->getCookieJar()->clear();
        $this->signUp('parent@example.org');
        $leo = $this->createChild('Léo', 'cm2');
        $this->call('PUT', '/api/children/'.$leo.'/pin', ['pin' => '2580']);
        self::assertResponseStatusCodeSame(204);
        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $this->joinCode, 'displayName' => 'Léo B.']);
        self::assertResponseStatusCodeSame(201);

        $this->client->getCookieJar()->clear();
        $this->logIn('maitresse@example.org');

        return [$classroom, $leo];
    }

    /**
     * Relie un appareil familial à l'enfant, par un code de liaison du parent connecté.
     */
    private function pairFamilyDevice(string $childId): void
    {
        $this->call('POST', '/api/children/'.$childId.'/pairing-codes');
        self::assertResponseStatusCodeSame(201);
        $this->call('POST', '/api/devices/pairings', ['pairingCode' => $this->json()['code'], 'shared' => false]);
        self::assertResponseStatusCodeSame(201);
    }

    private function createdId(EntityManagerInterface $entityManager): string
    {
        $course = $entityManager->getRepository(Course::class)->findOneBy([]);
        self::assertInstanceOf(Course::class, $course);

        return $course->id()->value;
    }
}
