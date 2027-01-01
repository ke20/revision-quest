<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Application\Bus\CommandBus;
use App\Application\Command\Account\UseAssistantToken\UseAssistantTokenInput;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;
use App\Infrastructure\Http\Problem\Problem;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Core\Exception\CustomUserMessageAuthenticationException;
use Symfony\Component\Security\Http\Authenticator\AbstractAuthenticator;
use Symfony\Component\Security\Http\Authenticator\Passport\Badge\UserBadge;
use Symfony\Component\Security\Http\Authenticator\Passport\SelfValidatingPassport;

/**
 * Le jeton d'assistant d'un adulte (`Authorization: Bearer rq_at_…`), dans le pare-feu assistant, sans état : rien
 * n'est lu ni écrit en session. Accepté seulement sur ROUTES ; toute autre route, un jeton inconnu, expiré ou révoqué :
 * 401. L'adulte reçoit ROLE_ASSISTANT (AdultUser::assistant()) ; les cas d'usage font les mêmes contrôles que pour sa
 * session.
 */
final class AssistantTokenAuthenticator extends AbstractAuthenticator
{
    /** Les routes qui acceptent le jeton (`security` du contrat : listCourses, createCourse, getCourse, updateCourse). */
    public const array ROUTES = ['courses_list', 'courses_create', 'courses_get', 'courses_update'];

    public function __construct(
        private readonly CommandBus $commandBus,
    ) {
    }

    public function supports(Request $request): bool
    {
        return null !== AssistantTokenRequestMatcher::bearer($request);
    }

    public function authenticate(Request $request): SelfValidatingPassport
    {
        if (!\in_array($request->attributes->get('_route'), self::ROUTES, true)) {
            throw new CustomUserMessageAuthenticationException('Route not open to assistant tokens.');
        }
        try {
            $owner = $this->commandBus->dispatch(new UseAssistantTokenInput((string) AssistantTokenRequestMatcher::bearer($request)));
        } catch (AssistantTokenNotFoundException) {
            throw new CustomUserMessageAuthenticationException('Unknown, expired or revoked assistant token.');
        }
        $user = AdultUser::assistant($owner->tokenId, $owner->adultId, $owner->email);

        return new SelfValidatingPassport(new UserBadge($user->getUserIdentifier(), static fn (): AdultUser => $user));
    }

    public function onAuthenticationSuccess(Request $request, TokenInterface $token, string $firewallName): ?Response
    {
        return null;
    }

    public function onAuthenticationFailure(Request $request, AuthenticationException $exception): JsonResponse
    {
        return Problem::response(401, ['WWW-Authenticate' => 'Bearer']);
    }
}
