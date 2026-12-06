<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\ExclusiveInput;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\Middleware\MiddlewareInterface;
use Symfony\Component\Messenger\Middleware\StackInterface;

/**
 * Une commande ExclusiveInput prend le verrou de sa ressource (lockKey()) avant la transaction et le rend après :
 * deux requêtes sur la même ressource passent l'une après l'autre, et la seconde voit ce que la première a écrit.
 * Placé avant doctrine_transaction (messenger.yaml).
 */
final readonly class ExclusiveInputMiddleware implements MiddlewareInterface
{
    public function __construct(
        private LockFactory $locks,
    ) {
    }

    public function handle(Envelope $envelope, StackInterface $stack): Envelope
    {
        $input = $envelope->getMessage();
        if (!$input instanceof ExclusiveInput) {
            return $stack->next()->handle($envelope, $stack);
        }
        $lock = $this->locks->createLock($input->lockKey());
        $lock->acquire(true);
        try {
            return $stack->next()->handle($envelope, $stack);
        } finally {
            $lock->release();
        }
    }
}
