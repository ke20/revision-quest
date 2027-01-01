<?php

declare(strict_types=1);

namespace App\Application\Command\Maintenance\PurgeExpired;

use App\Application\Bus\Output;

final readonly class PurgeExpiredOutput implements Output
{
    public function __construct(
        public int $invitations,
        public int $pairingCodes,
        public int $classPostCodes,
        public int $sharedProfiles,
        public int $devices,
        public int $orphanChildren,
        public int $persistentLogins,
        public int $failedMessages,
        public int $assistantTokens,
    ) {
    }
}
