<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Course\CourseContent;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;

/**
 * Le corps d'une requête sur un chapitre, vérifié contre son schéma du contrat sur le JSON reçu décodé en objets (un
 * objet vide du contenu resterait sinon une liste) ; une valeur refusée est un 400 avec le champ en cause.
 */
final readonly class CourseRequest
{
    private function __construct(
        public \stdClass $body,
    ) {
    }

    /**
     * @param string $schema pointeur dans oas/schemas/course.yaml (`CourseCreate`)
     */
    public static function read(Request $request, ContractSchema $contract, string $schema): self|JsonResponse
    {
        $body = json_decode($request->getContent(), false, flags: \JSON_THROW_ON_ERROR);
        $violations = $contract->violations($body, 'course.yaml#/'.$schema);
        if ([] !== $violations) {
            return Problem::of(ProblemType::Validation, ['violations' => $violations]);
        }
        \assert($body instanceof \stdClass);

        return new self($body);
    }

    public function content(): CourseContent|JsonResponse
    {
        $json = json_encode($this->body->content, \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_UNICODE | \JSON_UNESCAPED_SLASHES | \JSON_PRESERVE_ZERO_FRACTION);
        try {
            return CourseContent::fromJson($json);
        } catch (\InvalidArgumentException $exception) {
            return Problem::of(ProblemType::Validation, ['violations' => [['field' => 'content', 'message' => $exception->getMessage()]]]);
        }
    }

    /**
     * @return list<ChildId>
     */
    public static function childIds(\stdClass $recipients): array
    {
        /** @var list<string> $ids vérifiés par le schéma */
        $ids = $recipients->childIds;

        return array_map(ChildId::fromString(...), $ids);
    }

    /**
     * @return list<ClassroomId>
     */
    public static function classroomIds(\stdClass $recipients): array
    {
        /** @var list<string> $ids vérifiés par le schéma */
        $ids = $recipients->classroomIds;

        return array_map(ClassroomId::fromString(...), $ids);
    }
}
