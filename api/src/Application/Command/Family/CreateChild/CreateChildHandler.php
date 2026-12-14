<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Exception\TooManyChildrenException;

/**
 * Crée le profil d'un enfant ; l'adulte qui le crée (un compte parent) en est le premier parent. Au plus
 * Child::MAX_PER_GUARDIAN enfants par adulte.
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
        $adult->requireRole(Role::Parent);
        if ($this->children->countByGuardian($input->adultId) >= Child::MAX_PER_GUARDIAN) {
            throw TooManyChildrenException::of($input->adultId);
        }
        $child = Child::create($adult, $input->pseudo, $input->level, $input->avatar);
        $this->children->add($child);

        return new CreateChildOutput($child->id());
    }
}
