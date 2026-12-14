<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildProgress;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Family\ChildRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\WorldProgressRepository;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\ChildSaveRepository;

/**
 * Le suivi d'un enfant pour l'un de ses parents : sa sauvegarde, l'historique par monde, les erreurs (par pages) et
 * le temps de jeu par jour.
 */
final readonly class GetChildProgressHandler implements QueryHandler
{
    /** Erreurs par page. */
    public const int MISTAKES = 200;

    /** Jours de jeu montrés. */
    public const int PLAY_DAYS = 60;

    public function __construct(
        private ChildRepository $children,
        private ChildSaveRepository $saves,
        private WorldProgressRepository $worlds,
        private ChildEventRepository $events,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(GetChildProgressInput $input): GetChildProgressOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $save = $this->saves->findByChild($child->id());

        return new GetChildProgressOutput(
            ChildOutput::of($child, $this->classrooms->findMemberships($child->id())),
            $save instanceof ChildSave ? SaveOutput::of($save) : null,
            array_map(WorldRecordOutput::of(...), $this->worlds->findByChild($child->id())),
            array_map(EventOutput::of(...), $this->events->findMistakes($child->id(), $input->before, self::MISTAKES)),
            $this->events->playTimeByDay($child->id(), self::PLAY_DAYS),
        );
    }
}
