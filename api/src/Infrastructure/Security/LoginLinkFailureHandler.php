<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\Authentication\AuthenticationFailureHandlerInterface;

/**
 * Lien expiré, déjà utilisé ou modifié : retour à la page de connexion de l'espace adulte, qui propose d'en demander un
 * nouveau, sans dire lequel des trois. Le lien s'ouvre depuis un e-mail : une page, jamais du JSON.
 */
final readonly class LoginLinkFailureHandler implements AuthenticationFailureHandlerInterface
{
    public const string TARGET = '/suivi/connexion?lien=invalide';

    public function onAuthenticationFailure(Request $request, AuthenticationException $exception): Response
    {
        // sans corps (RedirectResponse en écrit un en HTML)
        return new Response('', Response::HTTP_FOUND, ['Location' => self::TARGET, 'Cache-Control' => 'no-store']);
    }
}
