<?php

declare(strict_types=1);

namespace App\Tests\Functional\Auth;

use App\Infrastructure\Security\LoginLinkFailureHandler;
use App\Tests\Contract\OpenApiContract;
use App\Tests\Functional\ApiTestCase;
use Doctrine\DBAL\Connection;
use Symfony\Component\BrowserKit\Cookie;
use Symfony\Component\Mime\Email;

final class LoginLinkTest extends ApiTestCase
{
    public function testTheLinkOpensASessionAndCreatesTheAccount(): void
    {
        $this->logIn('Parent@Example.org ');

        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();
        self::assertSame('parent@example.org', $this->json()['email']);
        self::assertNull($this->json()['privacyAcceptedAt']);
    }

    public function testTheLinkWorksOnlyOnce(): void
    {
        $link = $this->requestLoginLink('parent@example.org');
        $this->client->request('GET', $link);
        self::assertResponseRedirects('/suivi');

        $this->client->getCookieJar()->clear();
        $this->client->request('GET', $link);
        OpenApiContract::get()->assertResponse('GET', '/api/auth/check', $this->client->getResponse());
        self::assertResponseRedirects(LoginLinkFailureHandler::TARGET);
        self::assertNull($this->client->getCookieJar()->get('rq_session'));
    }

    public function testAnEarlierLinkStopsWorkingAfterALogin(): void
    {
        $this->logIn('parent@example.org');
        $first = $this->requestLoginLink('parent@example.org');
        $second = $this->requestLoginLink('parent@example.org');

        $this->client->request('GET', $second);
        self::assertResponseRedirects('/suivi');
        $this->client->request('GET', $first);
        self::assertResponseRedirects(LoginLinkFailureHandler::TARGET);
    }

    public function testAUsedLinkStaysUsedAfterTheAccountIsDeleted(): void
    {
        $link = $this->requestLoginLink('parent@example.org');
        $this->client->request('GET', $link);
        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();

        $this->client->request('GET', $link);
        self::assertResponseRedirects(LoginLinkFailureHandler::TARGET);
    }

    public function testATamperedLinkIsRefused(): void
    {
        $link = $this->requestLoginLink('parent@example.org');

        $tampered = preg_replace('/([?&]user=)[^&]+/', '$1intrus%40example.org', $link);
        self::assertNotSame($link, $tampered);
        $this->client->request('GET', (string) $tampered);
        self::assertResponseRedirects(LoginLinkFailureHandler::TARGET);
    }

    public function testAnInvalidEmailIsAValidationProblem(): void
    {
        $this->call('POST', '/api/auth/link', ['email' => 'pas-un-email']);

        self::assertResponseStatusCodeSame(400);
        self::assertSame('email', $this->json()['violations'][0]['field']);
        self::assertEmailCount(0);
    }

    public function testAnUnexpectedFieldIsRefused(): void
    {
        $this->call('POST', '/api/auth/link', ['email' => 'parent@example.org', 'admin' => true]);

        self::assertResponseStatusCodeSame(400);
        self::assertSame('admin', $this->json()['violations'][0]['field']);
    }

    public function testOnlyJsonIsAccepted(): void
    {
        $this->call('POST', '/api/auth/link', 'email=parent@example.org', 'application/x-www-form-urlencoded');

        self::assertResponseStatusCodeSame(415);
    }

    public function testARequestFromAnotherSiteIsRefused(): void
    {
        $this->client->request('POST', '/api/auth/link', server: ['HTTP_ORIGIN' => 'https://evil.example', 'CONTENT_TYPE' => 'application/json'], content: '{"email":"parent@example.org"}');
        self::assertResponseStatusCodeSame(403);

        $this->client->request('POST', '/api/auth/link', server: ['CONTENT_TYPE' => 'application/json'], content: '{"email":"parent@example.org"}');
        self::assertResponseStatusCodeSame(403);
        self::assertEmailCount(0);
    }

    public function testAForeignHostNeverGetsALink(): void
    {
        $this->client->request('POST', 'http://evil.example/api/auth/link', server: ['HTTP_ORIGIN' => 'http://evil.example', 'CONTENT_TYPE' => 'application/json'], content: '{"email":"parent@example.org"}');

        self::assertResponseStatusCodeSame(400);
        self::assertEmailCount(0);
    }

    public function testTooManyRequestsForOneEmail(): void
    {
        for ($i = 0; $i < 3; ++$i) {
            $this->request('POST', '/api/auth/link', ['email' => 'parent@example.org']);
            self::assertResponseStatusCodeSame(202);
        }

        $this->call('POST', '/api/auth/link', ['email' => 'PARENT@example.org']);
        self::assertResponseStatusCodeSame(429);
        self::assertGreaterThan(0, (int) $this->client->getResponse()->headers->get('Retry-After'));
    }

    public function testLogout(): void
    {
        $this->logIn();

        $this->call('POST', '/api/auth/logout');
        self::assertResponseStatusCodeSame(204);

        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
    }

    public function testRememberMeReopensTheSessionWithoutANewLink(): void
    {
        $link = $this->requestLoginLink('parent@example.org', rememberMe: true);
        self::assertStringContainsString('&rememberMe=true', $link);
        $message = self::getMailerMessage();
        self::assertInstanceOf(Email::class, $message);
        self::assertStringContainsString('30 jours', (string) $message->getTextBody());
        $this->client->request('GET', $link);
        self::assertResponseRedirects('/suivi');

        $remember = $this->client->getCookieJar()->get('rq_remember');
        self::assertInstanceOf(Cookie::class, $remember);
        self::assertTrue($remember->isHttpOnly());
        self::assertSame('lax', $remember->getSameSite());
        self::assertEqualsWithDelta(time() + 30 * 86400, (int) $remember->getExpiresTime(), 60);

        $this->closeBrowser();
        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();
        self::assertSame('parent@example.org', $this->json()['email']);
    }

    public function testWithoutRememberMeTheSessionEndsWithTheBrowser(): void
    {
        $this->logIn();

        self::assertNull($this->client->getCookieJar()->get('rq_remember'));
        $this->closeBrowser();
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
    }

    public function testRememberMeMustBeABoolean(): void
    {
        $this->call('POST', '/api/auth/link', ['email' => 'parent@example.org', 'rememberMe' => 'oui']);

        self::assertResponseStatusCodeSame(400);
        self::assertEmailCount(0);
    }

    public function testLogoutForgetsThisDevice(): void
    {
        $this->client->request('GET', $this->requestLoginLink('parent@example.org', rememberMe: true));
        $remember = $this->rememberCookie();

        $this->call('POST', '/api/auth/logout');
        self::assertResponseStatusCodeSame(204);
        self::assertNull($this->client->getCookieJar()->get('rq_remember'));

        $this->client->getCookieJar()->set($remember);
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
    }

    public function testADeletedAccountIsNeverReopenedByItsCookie(): void
    {
        $this->signUp('parent@example.org');
        $this->client->getCookieJar()->clear();
        $this->client->request('GET', $this->requestLoginLink('parent@example.org', rememberMe: true));
        $remember = $this->rememberCookie();

        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();

        $this->client->getCookieJar()->clear();
        $this->client->getCookieJar()->set($remember);
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
    }

    public function testTheCookieIsRenewedOnAReturnVisitAndTheOldOneSoonExpires(): void
    {
        $this->client->request('GET', $this->requestLoginLink('parent@example.org', rememberMe: true));
        $old = $this->rememberCookie();
        // la dernière reconnexion date de 2 minutes : la suivante renouvelle le jeton
        $connection = self::getContainer()->get('doctrine.dbal.default_connection');
        self::assertInstanceOf(Connection::class, $connection);
        $connection->executeStatement("UPDATE persistent_login SET last_used_at = last_used_at - INTERVAL '2 minutes'");

        $this->closeBrowser();
        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();
        $new = $this->rememberCookie();
        self::assertNotSame($old->getValue(), $new->getValue());

        // une requête partie en même temps avec l'ancien jeton passe encore
        $this->client->getCookieJar()->clear();
        $this->client->getCookieJar()->set($old);
        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();

        // passé le délai de grâce, l'ancien jeton ressemble à un vol : la connexion gardée s'arrête
        $connection->executeStatement("UPDATE persistent_login SET last_used_at = last_used_at - INTERVAL '2 minutes'");
        $this->client->getCookieJar()->clear();
        $this->client->getCookieJar()->set($old);
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
        $this->client->getCookieJar()->clear();
        $this->client->getCookieJar()->set($new);
        $this->call('GET', '/api/me');
        self::assertResponseStatusCodeSame(401);
    }

    public function testDeletingTheAccountNeedsALoginByLink(): void
    {
        $this->client->request('GET', $this->requestLoginLink('parent@example.org', rememberMe: true));
        $this->closeBrowser();

        $this->call('DELETE', '/api/me');
        self::assertResponseStatusCodeSame(403);
        self::assertSame('/problems/recent-login-required', $this->json()['type']);
        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();

        $this->client->request('GET', $this->requestLoginLink('parent@example.org'));
        $this->call('DELETE', '/api/me');
        self::assertResponseIsSuccessful();
    }

    public function testAReturnVisitKeepsEarlierLinksValid(): void
    {
        $this->client->request('GET', $this->requestLoginLink('parent@example.org', rememberMe: true));
        $link = $this->requestLoginLink('parent@example.org');

        $this->closeBrowser();
        $this->call('GET', '/api/me');
        self::assertResponseIsSuccessful();

        $this->client->getCookieJar()->clear();
        $this->client->request('GET', $link);
        self::assertResponseRedirects('/suivi');
    }

    public function testLogoutWithoutASession(): void
    {
        $this->call('POST', '/api/auth/logout');

        self::assertResponseStatusCodeSame(401);
    }

    /**
     * Le navigateur fermé puis rouvert : seul le cookie rq_remember (s'il existe) survit, pas la session.
     */
    private function closeBrowser(): void
    {
        $jar = $this->client->getCookieJar();
        $remember = $jar->get('rq_remember');
        $jar->clear();
        if ($remember instanceof Cookie) {
            $jar->set($remember);
        }
    }

    private function rememberCookie(): Cookie
    {
        $cookie = $this->client->getCookieJar()->get('rq_remember');
        self::assertInstanceOf(Cookie::class, $cookie);

        return $cookie;
    }
}
