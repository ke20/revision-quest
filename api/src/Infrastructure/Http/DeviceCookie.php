<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use App\Domain\Device\DeviceKey;
use App\Domain\Device\Exception\UnknownDeviceException;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Le cookie rq_device : la clé d'un appareil relié. HttpOnly, SameSite=Strict, limité à /api, Secure en HTTPS ;
 * longue durée (400 jours, le maximum des navigateurs), reposé à chaque liaison.
 */
final class DeviceCookie
{
    public const string NAME = 'rq_device';

    private const string LIFETIME = '+400 days';

    /**
     * La clé envoyée par l'appareil ; null sans cookie ou si elle est mal formée.
     */
    public static function key(Request $request): ?DeviceKey
    {
        try {
            return DeviceKey::fromString((string) $request->cookies->get(self::NAME));
        } catch (\InvalidArgumentException) {
            return null;
        }
    }

    /**
     * @throws UnknownDeviceException sans clé valable (401) ; le handler vérifie ensuite que l'appareil existe
     */
    public static function requiredKey(Request $request): DeviceKey
    {
        return self::key($request) ?? throw UnknownDeviceException::create();
    }

    /**
     * Efface le cookie (appareil oublié).
     */
    public static function clear(Response $response, bool $secure): void
    {
        $response->headers->clearCookie(self::NAME, '/api', null, $secure, true, Cookie::SAMESITE_STRICT);
    }

    public static function create(DeviceKey $key, bool $secure): Cookie
    {
        return Cookie::create(self::NAME)
            ->withValue($key->value)
            ->withExpires(new \DateTimeImmutable(self::LIFETIME))
            ->withPath('/api')
            ->withSecure($secure)
            ->withHttpOnly(true)
            ->withSameSite(Cookie::SAMESITE_STRICT);
    }
}
