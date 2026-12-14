<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\DeviceRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\WorldProgressRepository;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\ChildSaveRepository;
use Symfony\Component\Clock\Clock;

final readonly class ExportHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private DeviceRepository $devices,
        private ChildSaveRepository $saves,
        private WorldProgressRepository $worlds,
        private ChildEventRepository $events,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(ExportInput $input): ExportOutput
    {
        $adult = $this->adults->get($input->adultId);
        $children = $this->children->findByGuardian($adult->id());
        $memberships = $this->classrooms->findMemberships(...array_map(static fn (Child $child): ChildId => $child->id(), $children));

        return new ExportOutput(
            exportedAt: Clock::get()->now(),
            adult: AccountOutput::of($adult),
            children: array_map(
                fn (Child $child): ExportedChildOutput => new ExportedChildOutput(
                    ChildOutput::of($child, $memberships),
                    array_map(DeviceOutput::of(...), $this->devices->findByChild($child->id())),
                    $this->save($child),
                    array_map(WorldRecordOutput::of(...), $this->worlds->findByChild($child->id())),
                    array_map(EventOutput::of(...), $this->events->findByChild($child->id())),
                ),
                $children,
            ),
            classrooms: array_map(ClassroomOutput::of(...), $this->classrooms->findByTeacher($adult->id())),
        );
    }

    private function save(Child $child): ?SaveOutput
    {
        $save = $this->saves->findByChild($child->id());

        return $save instanceof ChildSave ? SaveOutput::of($save) : null;
    }
}
