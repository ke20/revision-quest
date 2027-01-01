<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Account\AssistantTokenOutput;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Classroom\ListClassroomPosts\ClassroomPostOutput;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Application\Query\Sync\SaveOutput;
use App\Application\Service\CourseViewer;
use App\Application\Service\GradeBookReader;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Course\CourseRepository;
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
        private GradeBookReader $gradeBooks,
        private CourseRepository $courses,
        private CourseViewer $courseViewer,
        private AssistantTokenRepository $assistantTokens,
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
                    $this->gradeBooks->readAll($child->id()),
                ),
                $children,
            ),
            // 30 classes au plus par enseignant : une requête de postes par classe reste bornée
            classrooms: array_map(
                fn (Classroom $classroom): ExportedClassroomOutput => new ExportedClassroomOutput(
                    ClassroomOutput::of($classroom),
                    array_map(ClassroomPostOutput::of(...), $this->devices->findClassroomLinks($classroom->id())),
                ),
                $this->classrooms->findByTeacher($adult->id()),
            ),
            // seulement les chapitres que l'adulte a écrits : ceux des autres sont leurs données
            courses: $this->courseViewer->view($adult->id(), $this->courses->findByAuthor($adult->id()), withContent: true),
            assistantTokens: array_map(AssistantTokenOutput::of(...), $this->assistantTokens->findActiveByAdult($adult->id(), Clock::get()->now())),
        );
    }

    private function save(Child $child): ?SaveOutput
    {
        $save = $this->saves->findByChild($child->id());

        return $save instanceof ChildSave ? SaveOutput::of($save) : null;
    }
}
