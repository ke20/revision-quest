<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;

/**
 * Crée le profil d'un enfant ; l'adulte qui le crée en est le premier parent.
 */
final readonly class CreateChildHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
    ) {
    }

    public function __invoke(CreateChildInput $input): CreateChildOutput
    {
        $adult = $this->adults->get($input->adultId);
        $child = Child::create($adult, $input->pseudo, $input->level, $input->avatar);
        $this->children->add($child);

        return new CreateChildOutput($child->id());
    }
}
