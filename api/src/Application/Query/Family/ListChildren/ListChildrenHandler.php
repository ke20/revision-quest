<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildren;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Family\ChildRepository;

final readonly class ListChildrenHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(ListChildrenInput $input): ChildrenOutput
    {
        return new ChildrenOutput(array_map(ChildOutput::of(...), $this->children->findByGuardian($input->adultId)));
    }
}
