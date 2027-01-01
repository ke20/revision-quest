<?php

declare(strict_types=1);

namespace App\Tests\Integration\Maintenance;

use App\Application\Command\Account\CreateAssistantToken\CreateAssistantTokenInput;
use App\Application\Command\Account\StartPersistentLogin\StartPersistentLoginInput;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Device\RemoveDeviceChild\RemoveDeviceChildInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\InviteGuardian\InviteGuardianInput;
use App\Application\Command\Maintenance\PurgeExpired\PurgeExpiredInput;
use App\Application\Command\Maintenance\PurgeExpired\PurgeExpiredOutput;
use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantTokenLabel;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;

/**
 * La purge de nuit : ce qui ne sert plus part, le reste est gardé.
 */
final class PurgeExpiredTest extends IntegrationTestCase
{
    public function testTheNightlyPurgeRemovesWhatNoLongerServes(): void
    {
        self::mockTime('2026-11-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $mia = $this->createChild($parent, 'Mia');
        $this->commandBus()->dispatch(new InviteGuardianInput($parent, $leo, Email::fromString('autre@example.org')));
        $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $zoe));
        $this->pair($parent, $leo, shared: true);
        $family = $this->pair($parent, $zoe, shared: false);
        $this->pair($parent, $mia, shared: false);
        $this->commandBus()->dispatch(new RemoveDeviceChildInput($family->deviceKey, $zoe));
        // un enfant sans parent, ce qu'aucun cas d'usage ne laisse
        $this->entityManager()->getConnection()->executeStatement('DELETE FROM child_guardian WHERE child_id = ?', [$mia->value]);
        $this->failedMessage('2026-11-14 10:00:00');
        $this->failedMessage('2026-11-16 10:00:00');
        $this->commandBus()->dispatch(new StartPersistentLoginInput(Email::fromString('parent@example.org'), 'old-series', 'token'));
        self::mockTime('2026-11-15 10:00:01');
        $this->commandBus()->dispatch(new StartPersistentLoginInput(Email::fromString('parent@example.org'), 'recent-series', 'token'));
        // jetons d'assistant : l'un expiré le 14 décembre (90 jours), l'autre encore valable
        self::mockTime('2026-09-15 10:00:00');
        $this->commandBus()->dispatch(new CreateAssistantTokenInput($parent, AssistantTokenLabel::fromString('Ancien')));
        self::mockTime('2026-11-01 10:00:00');
        $this->commandBus()->dispatch(new CreateAssistantTokenInput($parent, AssistantTokenLabel::fromString('Récent')));

        self::mockTime('2026-12-15 10:00:00');
        $this->commandBus()->dispatch(new InviteGuardianInput($parent, $zoe, Email::fromString('autre@example.org')));
        $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $zoe));
        $this->pair($parent, $zoe, shared: true);

        $output = $this->commandBus()->dispatch(new PurgeExpiredInput());

        // appareils : celui que Zoé a quitté, et le poste partagé vidé de Léo juste avant
        self::assertEquals(new PurgeExpiredOutput(invitations: 1, pairingCodes: 1, classPostCodes: 0, sharedProfiles: 1, devices: 2, orphanChildren: 1, persistentLogins: 1, failedMessages: 1, assistantTokens: 1), $output);
        // restent : l'invitation et le code récents, Zoé sur son poste partagé, l'appareil de Mia (vide depuis sa
        // suppression, il part la nuit suivante), la connexion gardée revue il y a moins de 30 jours, le jeton valable
        self::assertSame(['invitation' => 1, 'pairing_code' => 1, 'device_child' => 1, 'device' => 2, 'child' => 2, 'persistent_login' => 1, 'assistant_token' => 1], [
            'invitation' => $this->rows('invitation'),
            'pairing_code' => $this->rows('pairing_code'),
            'device_child' => $this->rows('device_child'),
            'device' => $this->rows('device'),
            'child' => $this->rows('child'),
            'persistent_login' => $this->rows('persistent_login'),
            'assistant_token' => $this->rows('assistant_token'),
        ]);
    }

    private function createChild(AdultId $parent, string $pseudo): ChildId
    {
        return $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
    }

    private function pair(AdultId $parent, ChildId $childId, bool $shared): PairedDeviceOutput
    {
        $code = $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $childId))->code;

        return $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code, shared: $shared))->paired ?? self::fail('The device is not paired.');
    }

    /**
     * Un message en échec arrivé à cette date (UTC), comme le transport `failed` l'écrit.
     */
    private function failedMessage(string $at): void
    {
        $this->entityManager()->getConnection()->executeStatement(
            "INSERT INTO messenger_messages (body, headers, queue_name, created_at, available_at) VALUES ('{}', '{}', 'failed', :at, :at)",
            ['at' => $at],
        );
    }

    private function rows(string $table): int
    {
        return (int) $this->entityManager()->getConnection()->fetchOne('SELECT COUNT(*) FROM '.$table);
    }
}
