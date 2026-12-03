<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\Output;
use Symfony\Component\Messenger\Exception\HandlerFailedException;
use Symfony\Component\Messenger\HandleTrait;

/**
 * Envoie un Input sur un bus Messenger et rend l'Output de son handler.
 */
trait HandleInputTrait
{
    use HandleTrait;

    private function handleInput(object $input): Output
    {
        try {
            $output = $this->handle($input);
        } catch (HandlerFailedException $exception) {
            // l'exception du handler (domaine…) remonte telle quelle : l'appelant la reconnaît à sa classe
            throw $exception->getPrevious() ?? $exception;
        }
        if (!$output instanceof Output) {
            throw new \LogicException(\sprintf('The handler of %s must return an %s.', $input::class, Output::class));
        }

        return $output;
    }
}
