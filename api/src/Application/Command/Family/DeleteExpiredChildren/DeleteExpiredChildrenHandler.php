<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChildren;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use Symfony\Component\Clock\Clock;

final readonly class DeleteExpiredChildrenHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(DeleteExpiredChildrenInput $input): DeleteExpiredChildrenOutput
    {
        $children = $this->children->findDeletionsRequestedBefore(DeletionRequest::dueIfRequestedBefore(Clock::get()->now()));
        foreach ($children as $child) {
            $this->children->remove($child);
        }

        return new DeleteExpiredChildrenOutput(\count($children));
    }
}
