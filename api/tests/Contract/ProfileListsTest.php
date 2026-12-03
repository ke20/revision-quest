<?php

declare(strict_types=1);

namespace App\Tests\Contract;

use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Yaml\Yaml;

/**
 * Les listes du profil d'un enfant sont les mêmes dans le domaine, le contrat et le catalogue du jeu.
 */
final class ProfileListsTest extends TestCase
{
    public function testTheLevelsAreThoseOfTheContractAndOfTheGame(): void
    {
        $levels = array_column(Level::cases(), 'value');
        self::assertSame($levels, $this->contract()['Level']['enum']);

        $catalogue = json_decode((string) file_get_contents($this->root().'/packs/levels-subjects.json'), true, flags: \JSON_THROW_ON_ERROR);
        self::assertSame($levels, array_column($catalogue['levels'], 'id'));
    }

    public function testTheAvatarsAreThoseOfTheContract(): void
    {
        self::assertSame(Avatar::ALL, $this->contract()['Avatar']['enum']);
    }

    /**
     * @return array<string, array{enum: list<string>}>
     */
    private function contract(): array
    {
        /** @var array<string, array{enum: list<string>}> */
        return Yaml::parseFile($this->root().'/oas/schemas/common.yaml');
    }

    /**
     * La racine du dépôt (dans Docker : oas/ et packs/levels-subjects.json montés sous /, voir compose.yaml).
     */
    private function root(): string
    {
        return \dirname(__DIR__, 3);
    }
}
