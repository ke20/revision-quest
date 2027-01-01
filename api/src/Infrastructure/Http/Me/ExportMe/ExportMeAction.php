<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\ExportMe;

use App\Application\Bus\QueryBus;
use App\Application\Query\Account\Export\ExportedChildOutput;
use App\Application\Query\Account\Export\ExportedClassroomOutput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Sync\SaveOutput;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Http\Children\ProgressJson;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Http\Events\EventJson;
use App\Infrastructure\Http\Grades\GradeJson;
use App\Infrastructure\Http\JsonDate;
use App\Infrastructure\Http\Me\AccountJson;
use App\Infrastructure\Http\Me\AssistantTokenJson;
use App\Infrastructure\Http\Sync\SyncJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/me/export : toutes les données du compte, en un fichier JSON à télécharger.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ExportMeAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/me/export', name: 'me_export', methods: ['GET'])]
    public function __invoke(#[CurrentUser] AdultUser $user): JsonResponse
    {
        $export = $this->queryBus->ask(new ExportInput($user->id()));

        return new JsonResponse(
            [
                'exportedAt' => JsonDate::format($export->exportedAt),
                'adult' => AccountJson::of($export->adult),
                'children' => array_map(static fn (ExportedChildOutput $exported): array => [
                    'child' => ChildJson::of($exported->child),
                    'save' => $exported->save instanceof SaveOutput ? SyncJson::envelope($exported->save) : null,
                    'worlds' => array_map(ProgressJson::world(...), $exported->worlds),
                    'events' => array_map(EventJson::of(...), $exported->events),
                    'devices' => array_map(DeviceJson::device(...), $exported->devices),
                    'gradeBooks' => array_map(GradeJson::book(...), $exported->gradeBooks),
                ], $export->children),
                'classrooms' => array_map(static fn (ExportedClassroomOutput $exported): array => [
                    ...ClassroomJson::of($exported->classroom),
                    'posts' => array_map(ClassroomJson::post(...), $exported->posts),
                ], $export->classrooms),
                'courses' => array_map(CourseJson::course(...), $export->courses),
                'assistantTokens' => array_map(AssistantTokenJson::of(...), $export->assistantTokens),
            ],
            headers: [
                'Cache-Control' => 'no-store',
                'Content-Disposition' => 'attachment; filename="revision-quest-export.json"',
            ],
        );
    }
}
