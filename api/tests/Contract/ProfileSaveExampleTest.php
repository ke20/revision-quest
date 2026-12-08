<?php

declare(strict_types=1);

namespace App\Tests\Contract;

use App\Infrastructure\Http\ContractSchema;
use PHPUnit\Framework\TestCase;

/**
 * Une sauvegarde écrite par le moteur du jeu (oas/examples/profile-save.json, relue par tests/unit/contract.test.js)
 * suit le schéma ProfileSave que l'API vérifie : le jeu n'envoie rien que l'API refuse.
 */
final class ProfileSaveExampleTest extends TestCase
{
    public function testTheGameSaveFollowsTheContract(): void
    {
        $oas = \dirname(__DIR__, 3).'/oas';
        $save = json_decode((string) file_get_contents($oas.'/examples/profile-save.json'), false, flags: \JSON_THROW_ON_ERROR);

        self::assertSame([], new ContractSchema($oas.'/schemas')->violations($save, 'profile-save.yaml#/ProfileSave', 'data'));
    }
}
