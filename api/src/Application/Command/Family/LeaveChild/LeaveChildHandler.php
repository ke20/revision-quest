<?php

declare(strict_types=1);

namespace App\Application\Command\Family\LeaveChild;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;

/**
 * Un parent se retire lui-même (jamais un autre parent). Le seul parent ne peut pas : il supprime le profil.
 */
final readonly class LeaveChildHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(LeaveChildInput $input): LeaveChildOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $child->removeGuardian($input->adultId);

        return new LeaveChildOutput();
    }
}
