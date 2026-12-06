<?php

declare(strict_types=1);

namespace App\Tests\Unit\Infrastructure;

use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\UnlockDeviceChild\UnlockDeviceChildInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;
use App\Infrastructure\Messenger\ExclusiveInputMiddleware;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\InMemoryStore;
use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\Middleware\MiddlewareInterface;
use Symfony\Component\Messenger\Middleware\StackInterface;
use Symfony\Component\Messenger\Middleware\StackMiddleware;

final class ExclusiveInputMiddlewareTest extends TestCase
{
    public function testTheResourceIsLockedWhileTheCommandRuns(): void
    {
        $locks = new LockFactory(new InMemoryStore());
        $input = UnlockDeviceChildInput::class;
        $command = new UnlockDeviceChildInput(DeviceKey::generate(), ChildId::generate(), '2580');
        $probe = new class($locks, $command->lockKey()) implements MiddlewareInterface {
            public ?bool $freeDuringTheCommand = null;

            public function __construct(
                private readonly LockFactory $locks,
                private readonly string $key,
            ) {
            }

            public function handle(Envelope $envelope, StackInterface $stack): Envelope
            {
                $this->freeDuringTheCommand = $this->locks->createLock($this->key)->acquire(false);

                return $envelope;
            }
        };

        new ExclusiveInputMiddleware($locks)->handle(new Envelope($command), new StackMiddleware($probe));

        self::assertFalse($probe->freeDuringTheCommand, $input.' runs alone.');
        self::assertTrue($locks->createLock($command->lockKey())->acquire(false), 'The lock is released afterwards.');
    }

    public function testTheLockKeysHoldNoSecret(): void
    {
        $key = DeviceKey::generate();
        $inputs = [
            new UnlockDeviceChildInput($key, ChildId::generate(), '2580'),
            PairDeviceInput::withCard('b4wt-9khe', '2580'),
            PairDeviceInput::withPairingCode('K7MP4QXR'),
        ];

        foreach ($inputs as $input) {
            self::assertInstanceOf(ExclusiveInput::class, $input);
            foreach ([$key->value, 'B4WT9KHE', 'b4wt-9khe', 'K7MP4QXR', '2580'] as $secret) {
                self::assertStringNotContainsString($secret, $input->lockKey());
            }
        }
        // même carte tapée autrement : même verrou
        self::assertSame(PairDeviceInput::withCard('B4WT 9KHE', '1')->lockKey(), $inputs[1]->lockKey());
    }
}
