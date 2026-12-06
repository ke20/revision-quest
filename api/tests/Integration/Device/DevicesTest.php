<?php

declare(strict_types=1);

namespace App\Tests\Integration\Device;

use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Device\CreateLoginCard\CreateLoginCardInput;
use App\Application\Command\Device\CreateLoginCard\CreateLoginCardOutput;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\ForgetDevice\ForgetDeviceInput;
use App\Application\Command\Device\LockDevice\LockDeviceInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Device\RemoveDeviceChild\RemoveDeviceChildInput;
use App\Application\Command\Device\RenameDevice\RenameDeviceInput;
use App\Application\Command\Device\RevokeDevice\RevokeDeviceInput;
use App\Application\Command\Device\RevokeLoginCard\RevokeLoginCardInput;
use App\Application\Command\Device\UnlockDeviceChild\UnlockDeviceChildInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Device\GetDeviceChild\GetDeviceChildInput;
use App\Application\Query\Device\ListChildDevices\ListChildDevicesInput;
use App\Application\Query\Device\ListDeviceChildren\ListDeviceChildrenInput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\Exception\ChildNotLinkedException;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\DeviceNotFoundException;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Exception\InvalidPinException;
use App\Domain\Family\Exception\PinNotSetException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Tests\Integration\IntegrationTestCase;
use Symfony\Component\Mime\Email;
use Symfony\Component\Mime\RawMessage;

/**
 * Relier des appareils par le vrai bus, avec Doctrine et PostgreSQL. Chaque test est annulé à la fin.
 */
final class DevicesTest extends IntegrationTestCase
{
    public function testAPairingCodeLinksADeviceOnce(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');

        $code = $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $leo));
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:10:00'), $code->expiresAt);
        self::assertSame(1, $this->rows('pairing_code'));

        // le parent est là : pas besoin du code de l'enfant
        $paired = $this->paired(PairDeviceInput::withPairingCode($code->code));

        self::assertTrue($paired->childId->equals($leo));
        self::assertSame(0, $this->rows('pairing_code'));
        $this->entityManager()->clear();
        $device = $this->entityManager()->find(Device::class, $paired->deviceId->value) ?? self::fail('No device.');
        self::assertSame('Appareil du 06/12/2026', $device->label()->value);
        self::assertSame([$leo->value], array_map(static fn (Child $child): string => $child->id()->value, $device->children()));

        $this->expectException(PairingNotFoundException::class);
        $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code->code));
    }

    public function testAnExpiredPairingCodeIsRefused(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $parent = $this->adult('parent@example.org');
        $code = $this->code($parent, $this->createChild($parent, 'Léo'));

        self::mockTime('2026-12-06 10:10:00');
        $this->expectException(PairingNotFoundException::class);
        $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code));
    }

    public function testTheParentChoosesThePinOfTheChildForItsLevel(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $ana = $this->createChild($parent, 'Ana', 'cp', pin: null);

        try {
            $this->commandBus()->dispatch(new SetChildPinInput($parent, $ana, '2580'));
            self::fail('At CP, the PIN is made of 2 pictures.');
        } catch (InvalidPinException) {
            $this->addToAssertionCount(1);
        }
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $ana, '🐶🍓'));
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $leo, '2580'));

        $hash = $this->entityManager()->getConnection()->fetchOne('SELECT pin_hash FROM child WHERE id = ?', [$leo->value]);
        self::assertIsString($hash);
        self::assertStringStartsWith('$argon2id$', $hash);
        $child = $this->queryBus()->ask(new GetChildInput($parent, $ana));
        self::assertSame([true, 'emoji2'], [$child->hasPin, $child->pinKind]);

        $this->expectException(ChildNotFoundException::class);
        $this->commandBus()->dispatch(new SetChildPinInput($this->adult('inconnu@example.org'), $leo, '1357'));
    }

    public function testOnlyTheHashesAreStored(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $code = $this->code($parent, $leo);
        $card = $this->card($parent, $leo);
        $paired = $this->paired(PairDeviceInput::withCard($card->code, '2580'));

        $rows = $this->entityManager()->getConnection()->fetchAllAssociative(
            'SELECT key_hash AS hash FROM device UNION ALL SELECT code_hash FROM pairing_code UNION ALL SELECT secret_hash FROM login_card UNION ALL SELECT code_hash FROM login_card',
        );
        $stored = implode(' ', array_column($rows, 'hash'));
        self::assertCount(4, $rows);
        foreach ([$code, $card->secret, $card->code, $paired->deviceKey->value] as $secret) {
            self::assertStringNotContainsString($secret, $stored);
        }
        self::assertMatchesRegularExpression('/^[0-9a-f]{64}( [0-9a-f]{64}){3}$/', $stored);
    }

    public function testTheLoginCardNeedsThePinAndWorksUntilItIsRenewedOrRevoked(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo', pin: null);

        // pas de carte sans code
        try {
            $this->commandBus()->dispatch(new CreateLoginCardInput($parent, $leo));
            self::fail('A card needs the PIN of the child.');
        } catch (PinNotSetException) {
            $this->addToAssertionCount(1);
        }
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $leo, '2580'));
        $first = $this->card($parent, $leo);

        // le QR code et le code court marchent, plusieurs fois, avec le code de l'enfant
        $byQr = $this->paired(PairDeviceInput::withCard($first->secret, ' 2580 '));
        $byCode = $this->paired(PairDeviceInput::withCard($first->code, '2580', label: DeviceLabel::fromString('Ordinateur')));
        self::assertFalse($byQr->deviceId->equals($byCode->deviceId));

        self::mockTime('2026-12-07 08:00:00');
        $second = $this->card($parent, $leo);
        self::assertEquals(new \DateTimeImmutable('2026-12-07 08:00:00'), $second->issuedAt);
        self::assertSame(1, $this->rows('login_card'));
        $this->assertRefused(PairDeviceInput::withCard($first->secret, '2580'));
        $this->assertRefused(PairDeviceInput::withCard($first->code, '2580'));
        $this->paired(PairDeviceInput::withCard($second->code, '2580'));

        // les appareils reliés par l'ancienne carte le restent
        self::assertCount(3, $this->queryBus()->ask(new ListChildDevicesInput($parent, $leo))->devices);

        $this->commandBus()->dispatch(new RevokeLoginCardInput($parent, $leo));
        $this->commandBus()->dispatch(new RevokeLoginCardInput($parent, $leo));
        self::assertSame(0, $this->rows('login_card'));
        $this->assertRefused(PairDeviceInput::withCard($second->secret, '2580'));
    }

    public function testFiveWrongPinsWithTheCardDisableItAndWarnTheParents(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $this->addGuardian($leo, $other);
        $card = $this->card($parent, $leo);

        $wrong = $this->commandBus()->dispatch(PairDeviceInput::withCard($card->code, '1357'));
        self::assertNull($wrong->paired);
        self::assertSame(4, $wrong->attemptsLeft);
        // un bon code remet le compteur à zéro
        $this->paired(PairDeviceInput::withCard($card->code, '2580'));

        $left = [];
        foreach (['1357', 'pas un code', '1111', '2468', '9753'] as $pin) {
            $left[] = $this->commandBus()->dispatch(PairDeviceInput::withCard($card->secret, $pin))->attemptsLeft;
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertSame(0, $this->rows('login_card'));
        self::assertEmailCount(2);
        $recipients = array_map(static fn (Email $email): string => $email->getTo()[0]->getAddress(), array_filter(self::getMailerMessages(), static fn (RawMessage $message): bool => $message instanceof Email));
        self::assertEqualsCanonicalizing(['parent@example.org', 'autre@example.org'], $recipients);
        $this->assertRefused(PairDeviceInput::withCard($card->code, '2580'));
    }

    public function testASiblingSharesTheFamilyDeviceBehindTheirPins(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé', pin: '1357');

        $first = $this->pairWithCode($parent, $leo);
        // seul sur l'appareil : déverrouillé, sans code
        self::assertTrue($this->queryBus()->ask(new GetDeviceChildInput($first->deviceKey, $leo))->unlocked);
        $unlocked = $this->commandBus()->dispatch(new UnlockDeviceChildInput($first->deviceKey, $leo, 'peu importe'));
        self::assertTrue($unlocked->unlocked);

        $second = $this->pairWithCode($parent, $zoe, $first->deviceKey, DeviceLabel::fromString('Ignoré'));
        // une clé inconnue (appareil supprimé) : un nouvel appareil
        $third = $this->pairWithCode($parent, $zoe, DeviceKey::generate());

        self::assertTrue($second->deviceId->equals($first->deviceId));
        self::assertSame($first->deviceKey->value, $second->deviceKey->value);
        self::assertFalse($third->deviceId->equals($first->deviceId));
        $children = $this->queryBus()->ask(new ListDeviceChildrenInput($first->deviceKey))->children;
        self::assertSame(['Léo' => false, 'Zoé' => true], array_column($children, 'unlocked', 'pseudo'));

        // deux enfants : chacun se déverrouille avec son code
        self::assertFalse($this->commandBus()->dispatch(new UnlockDeviceChildInput($first->deviceKey, $leo, '1357'))->unlocked);
        self::assertTrue($this->commandBus()->dispatch(new UnlockDeviceChildInput($first->deviceKey, $leo, '2580'))->unlocked);
        self::assertFalse($this->queryBus()->ask(new GetDeviceChildInput($first->deviceKey, $zoe))->unlocked);
        $this->entityManager()->clear();
        self::assertStringStartsWith('Appareil du ', ($this->entityManager()->find(Device::class, $first->deviceId->value) ?? self::fail('No device.'))->label()->value);
    }

    public function testMakingASiblingLeaveDoesNotOpenTheOtherProfile(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé', pin: '1357');
        $tablet = $this->pairWithCode($parent, $leo);
        $this->pairWithCode($parent, $zoe, $tablet->deviceKey);

        // Zoé tape 5 codes faux sur son propre profil : il est retiré, Léo reste seul
        for ($i = 0; $i < 5; ++$i) {
            $this->commandBus()->dispatch(new UnlockDeviceChildInput($tablet->deviceKey, $zoe, '9753'));
        }

        self::assertSame(['Léo' => false], array_column($this->queryBus()->ask(new ListDeviceChildrenInput($tablet->deviceKey))->children, 'unlocked', 'pseudo'));
        self::assertFalse($this->commandBus()->dispatch(new UnlockDeviceChildInput($tablet->deviceKey, $leo, '1357'))->unlocked);
        self::assertTrue($this->commandBus()->dispatch(new UnlockDeviceChildInput($tablet->deviceKey, $leo, '2580'))->unlocked);
        // un code juste suffit : seul sur la tablette, il n'en a plus besoin ensuite
        self::mockTime('+1 day');
        self::assertTrue($this->queryBus()->ask(new GetDeviceChildInput($tablet->deviceKey, $leo))->unlocked);
    }

    public function testAnUnknownKeyOrAnUnlinkedChild(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $paired = $this->pairWithCode($parent, $leo);

        try {
            $this->queryBus()->ask(new ListDeviceChildrenInput(DeviceKey::generate()));
            self::fail('An unknown key is refused.');
        } catch (UnknownDeviceException) {
            $this->addToAssertionCount(1);
        }

        $this->expectException(ChildNotLinkedException::class);
        $this->queryBus()->ask(new GetDeviceChildInput($paired->deviceKey, $this->createChild($parent, 'Zoé')));
    }

    public function testAnotherFamilyStartsANewDevice(): void
    {
        $parent = $this->adult('parent@example.org');
        $neighbour = $this->adult('voisin@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $first = $this->pairWithCode($parent, $leo);

        $second = $this->pairWithCode($neighbour, $this->createChild($neighbour, 'Tom'), $first->deviceKey);

        self::assertFalse($second->deviceId->equals($first->deviceId));
        self::assertNotSame($first->deviceKey->value, $second->deviceKey->value);
        self::assertFalse($second->shared);
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Device::class, $first->deviceId->value));
        self::assertSame([], $this->queryBus()->ask(new ListChildDevicesInput($parent, $leo))->devices);
        self::assertSame(['Tom'], array_column($this->queryBus()->ask(new ListDeviceChildrenInput($second->deviceKey))->children, 'pseudo'));
    }

    public function testASharedPostKeepsEachChildBehindTheirPin(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $parent = $this->adult('parent@example.org');
        $neighbour = $this->adult('voisin@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tom = $this->createChild($neighbour, 'Tom', pin: '1357');
        $post = $this->paired(PairDeviceInput::withCard($this->card($parent, $leo)->code, '2580', shared: true));
        self::assertTrue($post->shared);
        // seul sur le poste, mais un poste partagé demande toujours le code
        self::assertTrue($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $leo))->unlocked);

        // Tom arrive sur le même poste : Léo est verrouillé
        $this->paired(PairDeviceInput::withCard($this->card($neighbour, $tom)->secret, '1357', $post->deviceKey));
        $children = $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children;
        self::assertSame(['Léo' => false, 'Tom' => true], array_column($children, 'unlocked', 'pseudo'));
        self::assertSame([true, true], array_column($children, 'hasPin'));
        self::assertSame(['digits', 'digits'], array_column($children, 'pinKind'));
        try {
            $this->commandBus()->dispatch(new RemoveDeviceChildInput($post->deviceKey, $leo));
            self::fail('A locked child cannot leave the post.');
        } catch (DeviceActionRefusedException) {
            $this->addToAssertionCount(1);
        }

        $wrong = $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '1357'));
        self::assertFalse($wrong->unlocked);
        self::assertSame(4, $wrong->attemptsLeft);
        self::assertTrue($this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, ' 2580 '))->unlocked);
        self::assertTrue($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $leo))->unlocked);
        self::assertFalse($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $tom))->unlocked);

        // 10 minutes sans activité : verrouillé
        self::mockTime('2026-12-06 10:10:00');
        self::assertFalse($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $leo))->unlocked);

        $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '2580'));
        $this->commandBus()->dispatch(new LockDeviceInput($post->deviceKey));
        self::assertFalse($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $leo))->unlocked);

        // un parent ne retire que ses enfants du poste
        $this->commandBus()->dispatch(new RevokeDeviceInput($neighbour, $post->deviceId));
        self::assertSame(['Léo'], array_column($this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children, 'pseudo'));
    }

    public function testFiveWrongPinsRemoveTheProfileFromThePost(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $card = $this->card($parent, $leo);
        $post = $this->paired(PairDeviceInput::withCard($card->code, '2580', shared: true));
        $this->commandBus()->dispatch(new LockDeviceInput($post->deviceKey));

        $left = [];
        foreach (['1111', '1357', 'pas un code', '2468', '9753'] as $pin) {
            $left[] = $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, $pin))->attemptsLeft;
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children);
        try {
            $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '2580'));
            self::fail('The profile is no longer on the post.');
        } catch (ChildNotLinkedException) {
            $this->addToAssertionCount(1);
        }
        // la carte, elle, marche toujours : ses essais sont comptés à part
        $this->paired(PairDeviceInput::withCard($card->secret, '2580', $post->deviceKey));
        self::assertTrue($this->queryBus()->ask(new GetDeviceChildInput($post->deviceKey, $leo))->unlocked);
    }

    public function testWithoutAPinTheChildCannotUnlock(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo', pin: null);
        $post = $this->pairWithCode($parent, $leo, shared: true);
        $this->commandBus()->dispatch(new LockDeviceInput($post->deviceKey));

        $this->expectException(PinNotSetException::class);
        $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '2580'));
    }

    public function testAFamilyDeviceIsForgottenButNotASharedPost(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $home = $this->pairWithCode($parent, $leo);
        $post = $this->pairWithCode($parent, $leo, shared: true);

        $this->commandBus()->dispatch(new ForgetDeviceInput($home->deviceKey));
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Device::class, $home->deviceId->value));

        // seul sur un appareil familial, l'enfant retire son profil sans code
        $zoe = $this->createChild($parent, 'Zoé');
        $other = $this->pairWithCode($parent, $zoe);
        $this->commandBus()->dispatch(new RemoveDeviceChildInput($other->deviceKey, $zoe));
        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($other->deviceKey))->children);

        $this->expectException(DeviceActionRefusedException::class);
        $this->commandBus()->dispatch(new ForgetDeviceInput($post->deviceKey));
    }

    public function testRevokingUnlinksOnlyTheChildrenOfThatParent(): void
    {
        $parent = $this->adult('parent@example.org');
        $neighbour = $this->adult('voisin@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $tom = $this->createChild($neighbour, 'Tom');
        $paired = $this->pairWithCode($parent, $leo, shared: true);
        $this->pairWithCode($parent, $zoe, $paired->deviceKey);
        $this->pairWithCode($neighbour, $tom, $paired->deviceKey);

        $this->commandBus()->dispatch(new RevokeDeviceInput($parent, $paired->deviceId));

        self::assertSame(['Tom'], array_column($this->queryBus()->ask(new ListDeviceChildrenInput($paired->deviceKey))->children, 'pseudo'));
        self::assertSame([], $this->queryBus()->ask(new ListChildDevicesInput($parent, $leo))->devices);
        // l'appareil n'est plus visible pour ce parent
        $this->expectException(DeviceNotFoundException::class);
        $this->commandBus()->dispatch(new RenameDeviceInput($parent, $paired->deviceId, DeviceLabel::fromString('Tablette')));
    }

    public function testAnyParentOfALinkedChildRenamesTheDevice(): void
    {
        $parent = $this->adult('parent@example.org');
        $stranger = $this->adult('inconnu@example.org');
        $paired = $this->pairWithCode($parent, $this->createChild($parent, 'Léo'));

        self::mockTime('+1 hour');
        $this->commandBus()->dispatch(new RenameDeviceInput($parent, $paired->deviceId, DeviceLabel::fromString('Tablette chez papa')));

        $this->entityManager()->clear();
        $device = $this->entityManager()->find(Device::class, $paired->deviceId->value) ?? self::fail('No device.');
        self::assertSame('Tablette chez papa', $device->label()->value);
        self::assertGreaterThan($device->createdAt(), $device->updatedAt());

        $this->expectException(DeviceNotFoundException::class);
        $this->commandBus()->dispatch(new RenameDeviceInput($stranger, $paired->deviceId, DeviceLabel::fromString('À moi')));
    }

    public function testCodesAndCardsAreForTheParentsOnly(): void
    {
        $parent = $this->adult('parent@example.org');
        $stranger = $this->adult('inconnu@example.org');
        $leo = $this->createChild($parent, 'Léo');

        foreach ([new CreatePairingCodeInput($stranger, $leo), new CreateLoginCardInput($stranger, $leo), new RevokeLoginCardInput($stranger, $leo)] as $input) {
            try {
                $this->commandBus()->dispatch($input);
                self::fail($input::class.' is for the parents only.');
            } catch (ChildNotFoundException) {
                $this->addToAssertionCount(1);
            }
        }
        $this->expectException(ChildNotFoundException::class);
        $this->queryBus()->ask(new ListChildDevicesInput($stranger, $leo));
    }

    public function testDeletingAChildDeletesItsLinksCardAndCodes(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $paired = $this->pairWithCode($parent, $leo);
        $this->pairWithCode($parent, $zoe, $paired->deviceKey);
        $this->card($parent, $leo);
        $this->code($parent, $leo);

        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $leo));

        $this->entityManager()->clear();
        self::assertSame(0, $this->rows('login_card'));
        self::assertSame(0, $this->rows('pairing_code'));
        self::assertSame(['Zoé'], array_column($this->queryBus()->ask(new ListDeviceChildrenInput($paired->deviceKey))->children, 'pseudo'));
    }

    public function testTheExportListsTheDevicesOfEachChild(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $paired = $this->pairWithCode($parent, $leo);

        $export = $this->queryBus()->ask(new ExportInput($parent));

        self::assertSame([$paired->deviceId->value], array_column($export->children[0]->devices, 'id'));
        self::assertTrue($export->children[0]->child->hasPin);

        // un compte supprimé emporte son enfant et ses liens ; l'appareil reste, sans enfant
        $this->commandBus()->dispatch(new DeleteAccountInput($parent));
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(Adult::class, $parent->value));
        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($paired->deviceKey))->children);
    }

    /**
     * Un enfant de CM2 (code en chiffres), avec ce code s'il est donné.
     */
    private function createChild(AdultId $parent, string $pseudo, string $level = 'cm2', ?string $pin = '2580'): ChildId
    {
        $childId = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString($level), Avatar::fromString('🦊')))->childId;
        if (null !== $pin) {
            $this->commandBus()->dispatch(new SetChildPinInput($parent, $childId, $pin));
        }

        return $childId;
    }

    private function code(AdultId $parent, ChildId $childId): string
    {
        return $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $childId))->code;
    }

    private function card(AdultId $parent, ChildId $childId): CreateLoginCardOutput
    {
        return $this->commandBus()->dispatch(new CreateLoginCardInput($parent, $childId));
    }

    private function pairWithCode(AdultId $parent, ChildId $childId, ?DeviceKey $deviceKey = null, ?DeviceLabel $label = null, bool $shared = false): PairedDeviceOutput
    {
        return $this->paired(PairDeviceInput::withPairingCode($this->code($parent, $childId), $deviceKey, $label, $shared));
    }

    private function paired(PairDeviceInput $input): PairedDeviceOutput
    {
        return $this->commandBus()->dispatch($input)->paired ?? self::fail('The device is not paired.');
    }

    private function assertRefused(PairDeviceInput $input): void
    {
        try {
            $this->commandBus()->dispatch($input);
            self::fail('The pairing is refused.');
        } catch (PairingNotFoundException) {
            $this->addToAssertionCount(1);
        }
    }

    /**
     * Un 2e parent, comme le fera l'invitation (étape 7).
     */
    private function addGuardian(ChildId $childId, AdultId $adultId): void
    {
        $child = $this->entityManager()->find(Child::class, $childId->value) ?? self::fail('No child.');
        $child->addGuardian($this->entityManager()->find(Adult::class, $adultId->value) ?? self::fail('No adult.'));
        $this->entityManager()->flush();
    }

    private function rows(string $table): int
    {
        return (int) $this->entityManager()->getConnection()->fetchOne('SELECT COUNT(*) FROM '.$table);
    }
}
