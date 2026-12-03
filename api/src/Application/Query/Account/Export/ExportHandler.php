<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\ChildRepository;
use Symfony\Component\Clock\Clock;

final readonly class ExportHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
    ) {
    }

    public function __invoke(ExportInput $input): ExportOutput
    {
        $adult = $this->adults->get($input->adultId);

        return new ExportOutput(
            exportedAt: Clock::get()->now(),
            adult: AccountOutput::of($adult),
            children: array_map(ChildOutput::of(...), $this->children->findByGuardian($adult->id())),
            classrooms: [],
        );
    }
}
