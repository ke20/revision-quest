<?php

declare(strict_types=1);

namespace App\Tests\Contract;

use App\Domain\Grade\GradeSubject;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Yaml\Yaml;

/**
 * Les matières des notes sont les mêmes dans le domaine, le contrat et le catalogue du jeu (ses matières, puis celles
 * du bulletin sans chapitre).
 */
final class GradeSubjectsTest extends TestCase
{
    public function testTheGradeSubjectsAreThoseOfTheContractAndOfTheCatalogue(): void
    {
        $subjects = array_column(GradeSubject::cases(), 'value');

        /** @var array{GradeSubject: array{enum: list<string>}} $contract */
        $contract = Yaml::parseFile($this->root().'/oas/schemas/grade.yaml');
        self::assertSame($subjects, $contract['GradeSubject']['enum']);

        /** @var array{subjects: list<array{id: string}>, gradeSubjects: list<array{id: string}>} $catalogue */
        $catalogue = json_decode((string) file_get_contents($this->root().'/packs/levels-subjects.json'), true, flags: \JSON_THROW_ON_ERROR);
        self::assertSame($subjects, [...array_column($catalogue['subjects'], 'id'), ...array_column($catalogue['gradeSubjects'], 'id')]);
    }

    /**
     * La racine du dépôt (dans Docker : oas/ et packs/levels-subjects.json montés sous /, voir compose.yaml).
     */
    private function root(): string
    {
        return \dirname(__DIR__, 3);
    }
}
