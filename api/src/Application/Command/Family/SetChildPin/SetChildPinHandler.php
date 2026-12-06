<?php

declare(strict_types=1);

namespace App\Application\Command\Family\SetChildPin;

use App\Application\Bus\CommandHandler;
use App\Application\Port\PinHasher;
use App\Domain\Family\ChildPin;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\PinKind;

/**
 * Un parent fait choisir son code à l'enfant, du type de son niveau ; il remplace le code d'avant (code oublié).
 */
final readonly class SetChildPinHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private PinHasher $pins,
    ) {
    }

    public function __invoke(SetChildPinInput $input): SetChildPinOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $kind = PinKind::forLevel($child->level());
        $child->changePin($this->pins->hash(ChildPin::fromString($input->pin, $kind)->value), $kind);

        return new SetChildPinOutput();
    }
}
