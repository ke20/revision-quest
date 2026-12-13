<?php

declare(strict_types=1);

namespace App\Tests\Integration\Family;

use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Family\CancelChildDeletion\CancelChildDeletionInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\LeaveChild\LeaveChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Domain\Account\Adult;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Tests\Integration\IntegrationTestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bridge\Doctrine\Middleware\Debug\DebugDataHolder;

/**
 * Les commandes qui changent les parents d'un enfant ou sa suppression verrouillent sa ligne (SELECT … FOR UPDATE)
 * avant de la lire : deux parents qui partent en même temps ne laissent pas l'enfant sans parent. Vérifié dans les
 * requêtes envoyées à PostgreSQL (DebugDataHolder de DoctrineBundle) : une autre connexion ne verrait pas l'enfant,
 * écrit dans la transaction du test.
 */
final class ChildLockTest extends IntegrationTestCase
{
    /**
     * @return iterable<string, array{string}>
     */
    public static function commands(): iterable
    {
        yield 'leave' => ['leave'];
        yield 'request a deletion' => ['request'];
        yield 'cancel a deletion' => ['cancel'];
        yield 'delete the account' => ['account'];
    }

    #[DataProvider('commands')]
    public function testTheChildRowIsLockedBeforeItIsRead(string $command): void
    {
        $parent = $this->adult('parent@example.org');
        $second = $this->adult('autre@example.org');
        $childId = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
        $child = $this->entityManager()->find(Child::class, $childId->value) ?? self::fail('No child.');
        $child->addGuardian($this->entityManager()->find(Adult::class, $second->value) ?? self::fail('No adult.'));
        $this->entityManager()->flush();
        $queries = $this->queries();
        $queries->reset();

        $this->commandBus()->dispatch(match ($command) {
            'leave' => new LeaveChildInput($second, $childId),
            'request' => new RequestChildDeletionInput($parent, $childId),
            'cancel' => new CancelChildDeletionInput($parent, $childId),
            default => new DeleteAccountInput($second),
        });

        // la première requête sur la table child (pas child_guardian) est le verrou
        $onChild = array_values(array_filter(
            array_column($queries->getData()['default'] ?? [], 'sql'),
            static fn (mixed $sql): bool => \is_string($sql) && 1 === preg_match('/\bchild\b/', $sql),
        ));
        self::assertNotEmpty($onChild);
        self::assertStringContainsString('FOR UPDATE', $onChild[0]);
    }

    private function queries(): DebugDataHolder
    {
        $holder = self::getContainer()->get('doctrine.debug_data_holder');
        self::assertInstanceOf(DebugDataHolder::class, $holder);

        return $holder;
    }
}
