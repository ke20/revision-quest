<?php

declare(strict_types=1);

namespace App\Application\Query\Family\GetChild;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Family\ChildRepository;

final readonly class GetChildHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(GetChildInput $input): ChildOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);

        return ChildOutput::of($child, $this->classrooms->findMemberships($child->id()));
    }
}
