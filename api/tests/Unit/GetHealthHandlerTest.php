<?php

declare(strict_types=1);

namespace App\Tests\Unit;

use App\Application\Port\DatabaseProbe;
use App\Application\Query\Health\GetHealth\GetHealthHandler;
use App\Application\Query\Health\GetHealth\GetHealthInput;
use PHPUnit\Framework\TestCase;

final class GetHealthHandlerTest extends TestCase
{
    public function testHealthyWhenTheDatabaseAnswers(): void
    {
        $output = new GetHealthHandler($this->probe(true))(new GetHealthInput());

        self::assertTrue($output->isHealthy());
    }

    public function testDegradedWhenTheDatabaseIsDown(): void
    {
        $output = new GetHealthHandler($this->probe(false))(new GetHealthInput());

        self::assertFalse($output->database);
        self::assertFalse($output->isHealthy());
    }

    private function probe(bool $reachable): DatabaseProbe
    {
        return new readonly class($reachable) implements DatabaseProbe {
            public function __construct(private bool $reachable)
            {
            }

            public function isReachable(): bool
            {
                return $this->reachable;
            }
        };
    }
}
