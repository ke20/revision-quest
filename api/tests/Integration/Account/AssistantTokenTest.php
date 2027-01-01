<?php

declare(strict_types=1);

namespace App\Tests\Integration\Account;

use App\Application\Command\Account\CreateAssistantToken\CreateAssistantTokenInput;
use App\Application\Command\Account\CreateAssistantToken\CreateAssistantTokenOutput;
use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Account\RevokeAssistantToken\RevokeAssistantTokenInput;
use App\Application\Command\Account\UseAssistantToken\UseAssistantTokenInput;
use App\Application\Query\Account\AssistantTokenOutput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Account\ListAssistantTokens\ListAssistantTokensInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\AssistantTokenId;
use App\Domain\Account\AssistantTokenLabel;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;
use App\Domain\Account\Exception\TooManyAssistantTokensException;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;

final class AssistantTokenTest extends IntegrationTestCase
{
    public function testATokenIsShownOnceAndOnlyItsHashIsKept(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');

        $created = $this->create($parent, '  Claude sur mon ordinateur ');

        self::assertMatchesRegularExpression('/^rq_at_[A-Za-z0-9_-]{43}$/', $created->token);
        self::assertSame('Claude sur mon ordinateur', $created->label);
        self::assertEquals(new \DateTimeImmutable('2027-03-01 10:00:00'), $created->expiresAt);
        $stored = $this->entityManager()->getConnection()->fetchAssociative('SELECT token_hash FROM assistant_token');
        self::assertSame(['token_hash' => hash('sha256', $created->token)], $stored);

        $this->entityManager()->clear();
        $tokens = $this->queryBus()->ask(new ListAssistantTokensInput($parent))->tokens;
        self::assertEquals([new AssistantTokenOutput($created->id, 'Claude sur mon ordinateur', new \DateTimeImmutable('2026-12-01 10:00:00'), new \DateTimeImmutable('2027-03-01 10:00:00'), null)], $tokens);
    }

    public function testATokenLeadsToItsAdultAndRecordsItsUseAtMostHourly(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $created = $this->create($parent);

        self::mockTime('2026-12-01 11:00:00');
        $owner = $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));
        self::assertTrue($owner->adultId->equals($parent));
        self::assertSame('parent@example.org', $owner->email);
        self::assertSame($created->id, $owner->tokenId->value);

        self::mockTime('2026-12-01 11:59:59');
        $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));
        self::assertEquals(new \DateTimeImmutable('2026-12-01 11:00:00'), $this->lastUsedAt($parent));

        self::mockTime('2026-12-01 12:00:00');
        $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));
        self::assertEquals(new \DateTimeImmutable('2026-12-01 12:00:00'), $this->lastUsedAt($parent));
    }

    public function testAnUnknownMalformedOrExpiredTokenIsRefused(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $created = $this->create($parent);

        foreach (['rq_at_'.str_repeat('A', 43), 'abc', '', substr($created->token, 0, -1)] as $token) {
            try {
                $this->commandBus()->dispatch(new UseAssistantTokenInput($token));
                self::fail('Token accepted: '.$token);
            } catch (AssistantTokenNotFoundException) {
            }
        }

        // 90 jours plus tard : expiré, et plus dans la liste
        self::mockTime('2027-03-01 10:00:00');
        $this->expectException(AssistantTokenNotFoundException::class);
        try {
            $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));
        } finally {
            self::assertSame([], $this->queryBus()->ask(new ListAssistantTokensInput($parent))->tokens);
        }
    }

    public function testFiveTokensAtMostAndARevokedOneNoLongerCounts(): void
    {
        $parent = $this->adult('parent@example.org');
        $ids = [];
        for ($i = 1; $i <= 5; ++$i) {
            self::mockTime('2026-12-01 10:00:0'.$i);
            $ids[] = $this->create($parent, 'Jeton '.$i)->id;
        }
        $labels = static fn (array $tokens): array => array_map(static fn (AssistantTokenOutput $token): string => $token->label, $tokens);
        self::assertSame(['Jeton 5', 'Jeton 4', 'Jeton 3', 'Jeton 2', 'Jeton 1'], $labels($this->queryBus()->ask(new ListAssistantTokensInput($parent))->tokens));

        try {
            $this->create($parent, 'Jeton 6');
            self::fail('A sixth token was created.');
        } catch (TooManyAssistantTokensException) {
        }

        $this->commandBus()->dispatch(new RevokeAssistantTokenInput($parent, AssistantTokenId::fromString($ids[0])));
        self::mockTime('2026-12-01 10:00:06');
        $this->create($parent, 'Jeton 6');
        self::assertSame(['Jeton 6', 'Jeton 5', 'Jeton 4', 'Jeton 3', 'Jeton 2'], $labels($this->queryBus()->ask(new ListAssistantTokensInput($parent))->tokens));
    }

    public function testARevokedTokenNoLongerWorksAndAnotherAdultCannotRevokeIt(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $created = $this->create($parent);
        $id = AssistantTokenId::fromString($created->id);

        try {
            $this->commandBus()->dispatch(new RevokeAssistantTokenInput($other, $id));
            self::fail('Another adult revoked the token.');
        } catch (AssistantTokenNotFoundException) {
        }
        $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));

        $this->commandBus()->dispatch(new RevokeAssistantTokenInput($parent, $id));
        $this->expectException(AssistantTokenNotFoundException::class);
        $this->commandBus()->dispatch(new UseAssistantTokenInput($created->token));
    }

    public function testAnAccountWithoutPrivacyOrRoleCreatesNoToken(): void
    {
        $adult = Adult::firstLogin(Email::fromString('nouveau@example.org'));
        $this->service(AdultRepository::class)->add($adult);
        $this->entityManager()->flush();

        try {
            $this->create($adult->id());
            self::fail('Token created before the privacy policy.');
        } catch (PrivacyNotAcceptedException) {
        }

        $adult->acceptPrivacy();
        $this->entityManager()->flush();
        $this->expectException(WrongRoleException::class);
        $this->create($adult->id());
    }

    public function testATeacherCreatesATokenToo(): void
    {
        $teacher = $this->adult('enseignante@example.org', Role::Teacher);

        $this->create($teacher);

        self::assertCount(1, $this->queryBus()->ask(new ListAssistantTokensInput($teacher))->tokens);
    }

    public function testTheExportListsTheTokensWithoutSecretAndTheAccountDeletionRemovesThem(): void
    {
        $parent = $this->adult('parent@example.org');
        $created = $this->create($parent);

        $export = $this->queryBus()->ask(new ExportInput($parent));
        self::assertSame([$created->id], array_map(static fn (AssistantTokenOutput $token): string => $token->id, $export->assistantTokens));

        $this->commandBus()->dispatch(new DeleteAccountInput($parent));
        self::assertSame(0, (int) $this->entityManager()->getConnection()->fetchOne('SELECT COUNT(*) FROM assistant_token'));
    }

    private function create(AdultId $adultId, string $label = 'Claude'): CreateAssistantTokenOutput
    {
        return $this->commandBus()->dispatch(new CreateAssistantTokenInput($adultId, AssistantTokenLabel::fromString($label)));
    }

    private function lastUsedAt(AdultId $adultId): ?\DateTimeImmutable
    {
        $this->entityManager()->clear();

        return $this->queryBus()->ask(new ListAssistantTokensInput($adultId))->tokens[0]->lastUsedAt ?? null;
    }
}
