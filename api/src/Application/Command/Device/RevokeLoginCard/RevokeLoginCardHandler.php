<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RevokeLoginCard;

use App\Application\Bus\CommandHandler;
use App\Domain\Device\LoginCard;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Family\ChildRepository;

/**
 * Désactive la carte (perdue). Sans carte, rien ne change. Les appareils déjà reliés le restent.
 */
final readonly class RevokeLoginCardHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private LoginCardRepository $cards,
    ) {
    }

    public function __invoke(RevokeLoginCardInput $input): RevokeLoginCardOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $card = $this->cards->findByChild($child->id());
        if ($card instanceof LoginCard) {
            $this->cards->remove($card);
        }

        return new RevokeLoginCardOutput();
    }
}
