<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\CommandBus;
use App\Application\Bus\CommandInput;
use App\Application\Bus\Output;
use Symfony\Component\Messenger\MessageBusInterface;

final class MessengerCommandBus implements CommandBus
{
    use HandleInputTrait;

    public function __construct(MessageBusInterface $commandBus)
    {
        $this->messageBus = $commandBus;
    }

    public function dispatch(CommandInput $input): Output
    {
        /* @phpstan-ignore return.type (the handler of a CommandInput<T> returns a T: Messenger cannot type it) */
        return $this->handleInput($input);
    }
}
