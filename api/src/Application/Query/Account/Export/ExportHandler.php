<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;
use App\Domain\Account\AdultRepository;
use App\Domain\Device\DeviceRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use Symfony\Component\Clock\Clock;

final readonly class ExportHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(ExportInput $input): ExportOutput
    {
        $adult = $this->adults->get($input->adultId);

        return new ExportOutput(
            exportedAt: Clock::get()->now(),
            adult: AccountOutput::of($adult),
            children: array_map(
                fn (Child $child): ExportedChildOutput => new ExportedChildOutput(
                    ChildOutput::of($child),
                    array_map(DeviceOutput::of(...), $this->devices->findByChild($child->id())),
                ),
                $this->children->findByGuardian($adult->id()),
            ),
            classrooms: [],
        );
    }
}
