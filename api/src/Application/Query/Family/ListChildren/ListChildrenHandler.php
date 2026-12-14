<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildren;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

final readonly class ListChildrenHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(ListChildrenInput $input): ChildrenOutput
    {
        $children = $this->children->findByGuardian($input->adultId);
        $memberships = $this->classrooms->findMemberships(...array_map(static fn (Child $child): ChildId => $child->id(), $children));

        return new ChildrenOutput(array_map(static fn (Child $child): ChildOutput => ChildOutput::of($child, $memberships), $children));
    }
}
