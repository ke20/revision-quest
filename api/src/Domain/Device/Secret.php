<?php

declare(strict_types=1);

namespace App\Domain\Device;

/**
 * Les secrets tirés au hasard : codes faciles à lire et à taper, clés longues. Seule leur empreinte est gardée en base.
 */
final class Secret
{
    /** 32 caractères sans 0 / O, 1 / I : 5 bits par caractère. */
    public const string CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    /**
     * Un code de $length caractères de CODE_ALPHABET.
     */
    public static function code(int $length): string
    {
        $code = '';
        for ($i = 0; $i < $length; ++$i) {
            $code .= self::CODE_ALPHABET[random_int(0, \strlen(self::CODE_ALPHABET) - 1)];
        }

        return $code;
    }

    /**
     * Un code que $isUsed ne connaît pas encore (une collision est rare avec 8 caractères, mais possible).
     *
     * @param \Closure(string): bool $isUsed
     */
    public static function unusedCode(int $length, \Closure $isUsed): string
    {
        for ($try = 0; $try < 5; ++$try) {
            $code = self::code($length);
            if (!$isUsed($code)) {
                return $code;
            }
        }

        throw new \RuntimeException('No unused code after 5 tries.');
    }

    /**
     * Ce qu'une carte reçoit : le secret du QR code tel quel (long), ou le code court tapé remis en forme.
     */
    public static function normalizeCard(string $card): string
    {
        return \strlen($card) < 32 ? self::normalizeCode($card) : $card;
    }

    /**
     * Un code tel que tapé, remis en forme : majuscules, sans espaces ni tirets (k7mp-4qxr : K7MP4QXR).
     */
    public static function normalizeCode(string $typed): string
    {
        return strtoupper(str_replace([' ', '-'], '', $typed));
    }

    /**
     * Une clé de 256 bits en base64url sans remplissage (43 caractères).
     */
    public static function token(): string
    {
        return rtrim(strtr(base64_encode(random_bytes(32)), '+/', '-_'), '=');
    }
}
