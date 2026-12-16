<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListDueChildDeletions;

use App\Application\Bus\QueryHandler;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use Symfony\Component\Clock\Clock;

final readonly class ListDueChildDeletionsHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(ListDueChildDeletionsInput $input): DueChildDeletionsOutput
    {
        $children = $this->children->findDeletionsRequestedBefore(DeletionRequest::dueIfRequestedBefore(Clock::get()->now()));

        return new DueChildDeletionsOutput(array_map(static fn (Child $child): string => $child->id()->value, $children));
    }
}
