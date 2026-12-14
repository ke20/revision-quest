<?php

declare(strict_types=1);

namespace App\Application\Command\Family\SetChildPin;

use App\Application\Bus\CommandHandler;
use App\Application\Service\ChildPinChanger;
use App\Domain\Family\ChildRepository;

/**
 * Un parent fait choisir son code à l'enfant, du type de son niveau ; il remplace le code d'avant (code oublié) et
 * débloque l'enfant sur les postes de ses classes.
 */
final readonly class SetChildPinHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildPinChanger $pins,
    ) {
    }

    public function __invoke(SetChildPinInput $input): SetChildPinOutput
    {
        $this->pins->change($this->children->getForGuardian($input->childId, $input->adultId), $input->pin);

        return new SetChildPinOutput();
    }
}
