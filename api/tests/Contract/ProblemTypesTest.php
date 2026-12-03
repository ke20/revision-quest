<?php

declare(strict_types=1);

namespace App\Tests\Contract;

use App\Infrastructure\Http\Problem\ProblemType;
use PHPUnit\Framework\TestCase;

/**
 * Chaque type d'erreur renvoyé par l'API est décrit dans le contrat oas/.
 */
final class ProblemTypesTest extends TestCase
{
    public function testEveryProblemTypeIsInTheContract(): void
    {
        $contract = '';
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator(\dirname(__DIR__, 3).'/oas', \FilesystemIterator::SKIP_DOTS)) as $file) {
            if ($file instanceof \SplFileInfo && 'yaml' === $file->getExtension()) {
                $contract .= file_get_contents($file->getPathname());
            }
        }

        foreach (ProblemType::cases() as $type) {
            self::assertStringContainsString('`'.$type->value.'`', $contract, $type->name.' is not described in oas/.');
        }
    }
}
