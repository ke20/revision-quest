<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\Output;
use App\Application\Bus\QueryBus;
use App\Application\Bus\QueryInput;
use Symfony\Component\Messenger\MessageBusInterface;

final class MessengerQueryBus implements QueryBus
{
    use HandleInputTrait;

    public function __construct(MessageBusInterface $queryBus)
    {
        $this->messageBus = $queryBus;
    }

    public function ask(QueryInput $input): Output
    {
        /* @phpstan-ignore return.type (the handler of a QueryInput<T> returns a T: Messenger cannot type it) */
        return $this->handleInput($input);
    }
}
