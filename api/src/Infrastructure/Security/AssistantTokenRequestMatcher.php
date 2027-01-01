<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestMatcherInterface;

/**
 * Les requêtes du pare-feu assistant (security.yaml) : sous /api, avec un en-tête `Authorization: Bearer …`. Elles ne
 * passent jamais par le pare-feu principal : ni session, ni cookie rq_remember.
 */
final readonly class AssistantTokenRequestMatcher implements RequestMatcherInterface
{
    public function matches(Request $request): bool
    {
        return str_starts_with($request->getPathInfo(), '/api/') && null !== self::bearer($request);
    }

    /**
     * Le jeton de l'en-tête `Authorization: Bearer <jeton>` (schéma sans casse), ou null sans cet en-tête.
     */
    public static function bearer(Request $request): ?string
    {
        $header = (string) $request->headers->get('Authorization');

        return 1 === preg_match('/^Bearer(?:\s+(\S*))?\s*$/i', $header, $match) ? ($match[1] ?? '') : null;
    }
}
