<?php

declare(strict_types=1);

namespace App\Domain\Progress;

/**
 * La période du suivi : les $days derniers jours entiers à Paris, aujourd'hui compris (7 jours = aujourd'hui et les
 * 6 d'avant). Les mêmes jours pour le temps de jeu, les chapitres et les erreurs.
 */
final readonly class PlayPeriod
{
    /** Les jours se comptent à Paris (les dates sont gardées en UTC). */
    public const string TIME_ZONE = 'Europe/Paris';

    /** Le début de la période : minuit à Paris, il y a $days - 1 jours. */
    public static function since(int $days, \DateTimeImmutable $now): \DateTimeImmutable
    {
        return $now->setTimezone(new \DateTimeZone(self::TIME_ZONE))->setTime(0, 0)->modify(\sprintf('-%d days', $days - 1));
    }

    /**
     * Le début de la période vue par l'enseignant d'une classe : jamais avant le rattachement de l'élève ($joinedAt).
     * Sans période ($days null) : depuis le rattachement.
     */
    public static function sinceJoining(?int $days, \DateTimeImmutable $now, \DateTimeImmutable $joinedAt): \DateTimeImmutable
    {
        return null === $days ? $joinedAt : max(self::since($days, $now), $joinedAt);
    }

    /** Le début des $days jours d'avant la période qui commence à $since (pour la tendance). */
    public static function before(int $days, \DateTimeImmutable $since): \DateTimeImmutable
    {
        return $since->modify(\sprintf('-%d days', $days));
    }
}
