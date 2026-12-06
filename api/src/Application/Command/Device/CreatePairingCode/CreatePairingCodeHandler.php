<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreatePairingCode;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Device\PairingCode;
use App\Domain\Device\PairingCodeRepository;
use App\Domain\Device\Secret;
use App\Domain\Family\ChildRepository;

/**
 * Un parent crée un code pour relier un appareil à son enfant (valable 10 minutes, une seule fois).
 */
final readonly class CreatePairingCodeHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private PairingCodeRepository $pairingCodes,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(CreatePairingCodeInput $input): CreatePairingCodeOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $code = Secret::unusedCode(PairingCode::LENGTH, fn (string $code): bool => $this->pairingCodes->findByHash($this->hasher->hash($code)) instanceof PairingCode);
        $pairingCode = PairingCode::issue($child, $this->hasher->hash($code));
        $this->pairingCodes->add($pairingCode);

        return new CreatePairingCodeOutput($code, $pairingCode->expiresAt());
    }
}
