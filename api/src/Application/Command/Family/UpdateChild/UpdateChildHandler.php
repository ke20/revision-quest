<?php

declare(strict_types=1);

namespace App\Application\Command\Family\UpdateChild;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;

final readonly class UpdateChildHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(UpdateChildInput $input): UpdateChildOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $child->change($input->pseudo, $input->level, $input->avatar);

        return new UpdateChildOutput();
    }
}
