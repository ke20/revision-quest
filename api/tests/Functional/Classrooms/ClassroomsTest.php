<?php

declare(strict_types=1);

namespace App\Tests\Functional\Classrooms;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\DisplayName;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Functional\ApiTestCase;
use Doctrine\ORM\EntityManagerInterface;

final class ClassroomsTest extends ApiTestCase
{
    private const string UNKNOWN = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

    public function testWithoutASession(): void
    {
        foreach ([
            'GET /api/classrooms',
            'GET /api/classroom-codes/K7P-2QX',
            'GET /api/classrooms/'.self::UNKNOWN,
            'DELETE /api/classrooms/'.self::UNKNOWN,
            'POST /api/classrooms/'.self::UNKNOWN.'/join-code',
            'DELETE /api/classrooms/'.self::UNKNOWN.'/children/'.self::UNKNOWN,
            'DELETE /api/children/'.self::UNKNOWN.'/classrooms/'.self::UNKNOWN,
        ] as $route) {
            [$method, $path] = explode(' ', $route);
            $this->call($method, $path);
            self::assertResponseStatusCodeSame(401, $route);
        }
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        self::assertResponseStatusCodeSame(401);
        $this->call('PATCH', '/api/classrooms/'.self::UNKNOWN, ['name' => '5e B']);
        self::assertResponseStatusCodeSame(401);
        $this->call('POST', '/api/children/'.self::UNKNOWN.'/classrooms', ['joinCode' => 'K7P2QX', 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(401);
    }

    public function testATeacherCreatesRenamesRenewsAndDeletesAClassroom(): void
    {
        $this->newTeacher();

        $this->call('POST', '/api/classrooms', ['name' => ' 5e B — anglais ', 'subjects' => ['anglais', 'espagnol']]);
        self::assertResponseStatusCodeSame(201);
        $classroom = $this->json();
        self::assertSame(['5e B — anglais', ['anglais', 'espagnol'], 0], [$classroom['name'], $classroom['subjects'], $classroom['childCount']]);
        self::assertResponseHeaderSame('Location', '/api/classrooms/'.$classroom['id']);
        $path = '/api/classrooms/'.$classroom['id'];

        $this->call('GET', '/api/classrooms');
        self::assertResponseIsSuccessful();
        self::assertSame([$classroom], $this->json());

        $this->call('PATCH', $path, ['name' => '5e B']);
        self::assertResponseIsSuccessful();
        self::assertSame(['5e B', ['anglais', 'espagnol'], $classroom['joinCode']], [$this->json()['name'], $this->json()['subjects'], $this->json()['joinCode']]);

        $this->call('POST', $path.'/join-code');
        self::assertResponseIsSuccessful();
        self::assertNotSame($classroom['joinCode'], $this->json()['joinCode']);

        $this->call('GET', $path);
        self::assertResponseIsSuccessful();
        self::assertSame([], $this->json()['children']);

        $this->call('DELETE', $path);
        self::assertResponseStatusCodeSame(204);
        $this->call('GET', $path);
        self::assertResponseStatusCodeSame(404);
    }

    public function testAClassroomForAllSubjects(): void
    {
        $this->newTeacher();

        $this->call('POST', '/api/classrooms', ['name' => 'CM2', 'subjects' => null]);

        self::assertResponseStatusCodeSame(201);
        self::assertNull($this->json()['subjects']);
    }

    public function testAnInvalidClassroomIsRefused(): void
    {
        $this->newTeacher();

        foreach ([
            [['name' => '', 'subjects' => null], 'name'],
            [['name' => str_repeat('a', 61), 'subjects' => null], 'name'],
            [['name' => '5e B', 'subjects' => []], 'subjects'],
            [['name' => '5e B', 'subjects' => ['latin']], 'subjects[0]'],
            [['name' => '5e B', 'subjects' => ['anglais', 'anglais']], 'subjects'],
            [['name' => '5e B'], 'subjects'],
            [['subjects' => null], 'name'],
        ] as [$body, $field]) {
            $this->call('POST', '/api/classrooms', $body);
            self::assertResponseStatusCodeSame(400, json_encode($body, \JSON_THROW_ON_ERROR));
            self::assertContains($field, array_column($this->json()['violations'], 'field'), json_encode($body, \JSON_THROW_ON_ERROR));
        }
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null, 'level' => '5e']);
        self::assertResponseStatusCodeSame(400);
        $this->call('POST', '/api/classrooms', 'name=5e B', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);

        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $path = '/api/classrooms/'.$this->stringField('id');
        $this->call('PATCH', $path, ['name' => '']);
        self::assertResponseStatusCodeSame(400);
        $this->call('PATCH', $path, ['subjects' => ['maths']]);
        self::assertResponseStatusCodeSame(400);
        $this->call('PATCH', $path, 'name=5e B', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testCreatingAClassroomNeedsThePrivacyPolicy(): void
    {
        $this->logIn('prof@example.org');

        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);

        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);
    }

    public function testPreviewingAClassroomNeedsThePrivacyPolicy(): void
    {
        $this->logIn('parent@example.org');

        $this->call('GET', '/api/classroom-codes/K7P2QX');

        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/privacy-not-accepted', $this->json()['type']);
    }

    public function testOnlyATeacherCreatesAClassroomAndOnlyAParentPreviewsOne(): void
    {
        $this->newParent();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);

        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $code = $this->stringField('joinCode');
        $this->call('GET', '/api/classroom-codes/'.$code);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/wrong-role', $this->json()['type']);
    }

    public function testATeacherHasAtMostThirtyClassrooms(): void
    {
        $this->newTeacher();
        for ($i = 0; $i < Classroom::MAX_PER_TEACHER; ++$i) {
            $this->request('POST', '/api/classrooms', ['name' => 'Classe '.$i, 'subjects' => null]);
            self::assertResponseStatusCodeSame(201);
        }

        $this->call('POST', '/api/classrooms', ['name' => 'Une de trop', 'subjects' => null]);

        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/too-many-classrooms', $this->json()['type']);
    }

    public function testAClassroomOfAnotherAdultIsInvisible(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $path = '/api/classrooms/'.$this->stringField('id');

        $this->newTeacher('autre@example.org');
        $this->call('GET', $path);
        self::assertResponseStatusCodeSame(404);
        $this->call('PATCH', $path, ['name' => 'Ma classe']);
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', $path.'/join-code');
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', $path.'/children/'.self::UNKNOWN);
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', $path);
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/classrooms');
        self::assertSame([], $this->json());
    }

    public function testAParentPreviewsJoinsAndLeavesAClassroom(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B — anglais', 'subjects' => ['anglais']]);
        $classroom = $this->json();
        $code = $this->stringField('joinCode');

        $this->newParent();
        $child = $this->createChild();
        $typed = strtolower(substr($code, 0, 3).'-'.substr($code, 3));
        $this->call('GET', '/api/classroom-codes/'.$typed);
        self::assertResponseIsSuccessful();
        self::assertSame(['name' => '5e B — anglais', 'subjects' => ['anglais'], 'teacherHint' => 'p•••@example.org', 'full' => false], $this->json());

        $this->call('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => $typed, 'displayName' => ' Léo B. ']);
        self::assertResponseStatusCodeSame(201);
        $joined = $this->json();
        self::assertSame([$classroom['id'], '5e B — anglais', ['anglais'], 'p•••@example.org', 'Léo B.'], [$joined['classroomId'], $joined['name'], $joined['subjects'], $joined['teacherHint'], $joined['displayName']]);
        // seul parent de l'enfant : personne d'autre à prévenir
        self::assertEmailCount(0);

        $this->call('GET', '/api/children/'.$child);
        self::assertSame([$joined], $this->json()['classrooms']);
        $this->call('GET', '/api/children');
        self::assertSame([$joined], $this->json()[0]['classrooms']);
        $this->call('GET', '/api/children/'.$child.'/progress');
        self::assertResponseIsSuccessful();
        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        self::assertSame([$joined], $this->json()['children'][0]['child']['classrooms']);
        self::assertSame([], $this->json()['classrooms']);

        $this->logIn('prof@example.org');
        $this->call('GET', '/api/classrooms/'.$classroom['id']);
        self::assertSame([['childId' => $child, 'displayName' => 'Léo B.', 'level' => 'cm2', 'joinedAt' => $joined['joinedAt'], 'hasPin' => false, 'pinKind' => 'digits', 'blocked' => false]], $this->json()['children']);
        $this->call('GET', '/api/me/export');
        self::assertResponseIsSuccessful();
        self::assertSame(1, $this->json()['classrooms'][0]['childCount']);

        $this->logIn('parent@example.org');
        $this->call('DELETE', '/api/children/'.$child.'/classrooms/'.$classroom['id']);
        self::assertResponseStatusCodeSame(204);
        $this->call('DELETE', '/api/children/'.$child.'/classrooms/'.$classroom['id']);
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/children/'.$child);
        self::assertSame([], $this->json()['classrooms']);
    }

    public function testAnUnknownCodeOrAnInvisibleChildIsNotFound(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $code = $this->stringField('joinCode');
        $unknown = 'ZZZZZZ' === $code ? 'YYYYYY' : 'ZZZZZZ';

        $this->newParent('autre@example.org');
        $other = $this->createChild();
        $this->newParent();
        $child = $this->createChild();

        $this->call('GET', '/api/classroom-codes/'.$unknown);
        self::assertResponseStatusCodeSame(404);
        $this->call('GET', '/api/classroom-codes/K7P2Q0');
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => $unknown, 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(404);
        $this->call('POST', '/api/children/'.$other.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(404);
        $this->call('DELETE', '/api/children/'.$child.'/classrooms/'.self::UNKNOWN);
        self::assertResponseStatusCodeSame(404);
    }

    public function testAnInvalidJoinIsRefused(): void
    {
        $this->newParent();
        $path = '/api/children/'.$this->createChild().'/classrooms';

        $this->call('POST', $path, ['joinCode' => 'K7P2Q0', 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('joinCode', $this->json()['violations'][0]['field']);
        $this->call('POST', $path, ['joinCode' => 'K7P2QX', 'displayName' => str_repeat('a', 31)]);
        self::assertResponseStatusCodeSame(400);
        self::assertSame('displayName', $this->json()['violations'][0]['field']);
        $this->call('POST', $path, 'joinCode=K7P2QX', 'application/x-www-form-urlencoded');
        self::assertResponseStatusCodeSame(415);
    }

    public function testAChildJoinsOnceUnderAFreeNameInAClassroomThatIsNotFull(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $classroom = $this->stringField('id');
        $code = $this->stringField('joinCode');

        $this->newParent();
        $leo = $this->createChild();
        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo B.']);
        self::assertResponseStatusCodeSame(201);

        $this->call('POST', '/api/children/'.$leo.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/already-in-classroom', $this->json()['type']);

        $leon = $this->createChild('Léon');
        $this->call('POST', '/api/children/'.$leon.'/classrooms', ['joinCode' => $code, 'displayName' => 'léo b.']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/display-name-taken', $this->json()['type']);

        $this->fill($classroom);
        $this->call('GET', '/api/classroom-codes/'.$code);
        self::assertTrue($this->json()['full']);
        $this->call('POST', '/api/children/'.$leon.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léon']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('/problems/classroom-full', $this->json()['type']);
    }

    public function testAChildIsInAtMostTenClassrooms(): void
    {
        $this->newTeacher();
        $codes = [];
        for ($i = 0; $i <= Classroom::MAX_PER_CHILD; ++$i) {
            $this->request('POST', '/api/classrooms', ['name' => 'Classe '.$i, 'subjects' => null]);
            $codes[] = $this->stringField('joinCode');
        }

        $this->newParent();
        $child = $this->createChild();
        foreach ($codes as $i => $code) {
            $this->request('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo']);
            self::assertResponseStatusCodeSame($i < Classroom::MAX_PER_CHILD ? 201 : 409);
        }

        self::assertSame('/problems/child-in-too-many-classrooms', $this->json()['type']);
    }

    public function testTheTeacherRemovesAChildAndItsParentIsWarned(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $classroom = $this->stringField('id');
        $code = $this->stringField('joinCode');
        $this->newParent();
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo']);

        $this->logIn('prof@example.org');
        $this->call('DELETE', '/api/classrooms/'.$classroom.'/children/'.$child);

        self::assertResponseStatusCodeSame(204);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertNotNull($email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        $this->call('DELETE', '/api/classrooms/'.$classroom.'/children/'.$child);
        self::assertResponseStatusCodeSame(404);
    }

    public function testCodesAreLimitedPerAdult(): void
    {
        $this->newParent();
        $child = $this->createChild();

        // aperçus et rattachements comptent ensemble, trouvés ou non
        for ($i = 0; $i < 20; ++$i) {
            if (0 === $i % 2) {
                $this->request('GET', '/api/classroom-codes/ZZZZZZ');
            } else {
                $this->request('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => 'ZZZZZZ', 'displayName' => 'Léo']);
            }
            self::assertResponseStatusCodeSame(404);
        }
        $this->call('GET', '/api/classroom-codes/ZZZZZZ');
        self::assertResponseStatusCodeSame(429);
        self::assertTrue($this->client->getResponse()->headers->has('Retry-After'));
        $this->call('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => 'ZZZZZZ', 'displayName' => 'Léo']);
        self::assertResponseStatusCodeSame(429);
    }

    public function testDeletingTheAccountDeletesItsClassrooms(): void
    {
        $this->newTeacher();
        $this->call('POST', '/api/classrooms', ['name' => '5e B', 'subjects' => null]);
        $code = $this->stringField('joinCode');
        $this->newParent();
        $child = $this->createChild();
        $this->call('POST', '/api/children/'.$child.'/classrooms', ['joinCode' => $code, 'displayName' => 'Léo']);

        $this->logIn('prof@example.org');
        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();
        self::assertEmailCount(1);

        $this->logIn('parent@example.org');
        $this->call('GET', '/api/children/'.$child);
        self::assertSame([], $this->json()['classrooms']);
    }

    /**
     * Un adulte connecté qui a accepté la politique de confidentialité.
     */
    private function newTeacher(string $email = 'prof@example.org'): void
    {
        $this->signUp($email, 'teacher');
    }

    private function newParent(string $email = 'parent@example.org'): void
    {
        $this->signUp($email);
    }

    private function createChild(string $pseudo = 'Léo'): string
    {
        $this->call('POST', '/api/children', ['pseudo' => $pseudo, 'level' => 'cm2', 'avatar' => '🦊']);
        self::assertResponseStatusCodeSame(201);

        return $this->stringField('id');
    }

    private function stringField(string $field): string
    {
        $value = $this->json()[$field];
        self::assertIsString($value);

        return $value;
    }

    /**
     * Remplit la classe jusqu'au plafond, sans passer par l'API (un parent par enfant).
     */
    private function fill(string $classroomId): void
    {
        $entityManager = self::getContainer()->get(EntityManagerInterface::class);
        self::assertInstanceOf(EntityManagerInterface::class, $entityManager);
        $classroom = $entityManager->find(Classroom::class, $classroomId) ?? self::fail('No classroom.');
        for ($i = $classroom->childCount(); $i < Classroom::MAX_CHILDREN; ++$i) {
            $parent = Adult::firstLogin(Email::fromString('famille'.$i.'@example.org'));
            $parent->acceptPrivacy();
            $parent->chooseRole(Role::Parent, false);
            $entityManager->persist($parent);
            $child = Child::create($parent, Pseudo::fromString('Élève'), Level::Cm2, Avatar::fromString('🦊'));
            $entityManager->persist($child);
            $classroom->addChild($child, DisplayName::fromString('Élève '.$i));
        }
        $entityManager->flush();
        $entityManager->clear();
    }
}
