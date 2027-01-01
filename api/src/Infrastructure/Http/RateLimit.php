<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\TooManyRequestsHttpException;
use Symfony\Component\RateLimiter\LimiterInterface;
use Symfony\Component\RateLimiter\RateLimit as Limit;

/**
 * Compte une tentative dans chaque limite de débit ; une limite atteinte : 429 avec Retry-After.
 */
final class RateLimit
{
    /**
     * La clé « adresse » d'une requête : l'IPv4, ou le préfixe /64 d'une IPv6 (un abonné en a souvent tout un /64,
     * changer d'adresse dedans ne doit pas contourner les limites).
     */
    public static function clientKey(Request $request): string
    {
        $ip = (string) $request->getClientIp();
        $packed = str_contains($ip, ':') ? inet_pton($ip) : false;
        if (false === $packed || 16 !== \strlen($packed)) {
            return $ip;
        }

        return inet_ntop(substr($packed, 0, 8).str_repeat("\0", 8)).'/64';
    }

    /**
     * La clé « enfant sur un appareil » (synchro, événements) : la clé de l'appareil jamais en clair, même dans le
     * cache des compteurs.
     */
    public static function deviceChildKey(string $deviceKey, string $childId): string
    {
        return hash('sha256', $deviceKey).':'.$childId;
    }

    public static function consume(LimiterInterface ...$limiters): void
    {
        foreach ($limiters as $limiter) {
            $limit = $limiter->consume();
            if (!$limit->isAccepted()) {
                self::refuse($limit);
            }
        }
    }

    /**
     * Vrai si la limite est atteinte, sans rien compter.
     */
    public static function reached(LimiterInterface $limiter): bool
    {
        return 0 === $limiter->consume(0)->getRemainingTokens();
    }

    /**
     * 429 avec Retry-After : secondes avant la prochaine tentative permise.
     */
    public static function refuse(LimiterInterface|Limit $limit): never
    {
        if ($limit instanceof LimiterInterface) {
            $limit = $limit->consume(0);
        }

        throw new TooManyRequestsHttpException(max(1, $limit->getRetryAfter()->getTimestamp() - time()));
    }
}
