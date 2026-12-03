<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\AdultId;

/**
 * La demande de suppression d'un enfant en cours : les autres parents ont DELAY pour s'y opposer.
 */
final readonly class DeletionRequest
{
    public const string DELAY = 'P14D';

    public function __construct(
        public AdultId $requestedBy,
        public \DateTimeImmutable $requestedAt,
    ) {
    }

    public function deleteAt(): \DateTimeImmutable
    {
        return $this->requestedAt->add(new \DateInterval(self::DELAY));
    }

    /**
     * Une demande faite au plus tard à la date renvoyée est échue à $now.
     */
    public static function dueIfRequestedBefore(\DateTimeImmutable $now): \DateTimeImmutable
    {
        return $now->sub(new \DateInterval(self::DELAY));
    }
}
