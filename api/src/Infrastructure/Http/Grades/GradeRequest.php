<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades;

use App\Domain\Grade\SchoolYear;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;

/**
 * Les paramètres d'adresse des notes : une valeur refusée est un 400 avec le champ en cause.
 */
final class GradeRequest
{
    /**
     * Le paramètre `year` : absent, null (l'année en cours) ; invalide, la réponse 400.
     */
    public static function year(Request $request): SchoolYear|JsonResponse|null
    {
        if (!$request->query->has('year')) {
            return null;
        }

        return self::schoolYear((string) $request->query->get('year'));
    }

    public static function schoolYear(string $value): SchoolYear|JsonResponse
    {
        try {
            if (1 !== preg_match('/^\d{4}$/', $value)) {
                throw new \InvalidArgumentException(\sprintf('Année scolaire entre %d et %d.', SchoolYear::FIRST, SchoolYear::LAST));
            }

            return SchoolYear::of((int) $value);
        } catch (\InvalidArgumentException $exception) {
            return self::invalid('year', $exception->getMessage());
        }
    }

    public static function invalid(string $field, string $message): JsonResponse
    {
        return Problem::of(ProblemType::Validation, ['violations' => [['field' => $field, 'message' => $message]]]);
    }
}
