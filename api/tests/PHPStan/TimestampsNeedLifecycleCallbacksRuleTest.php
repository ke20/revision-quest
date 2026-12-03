<?php

declare(strict_types=1);

namespace App\Tests\PHPStan;

use PHPStan\Rules\Rule;
use PHPStan\Testing\RuleTestCase;

/**
 * @extends RuleTestCase<TimestampsNeedLifecycleCallbacksRule>
 */
final class TimestampsNeedLifecycleCallbacksRuleTest extends RuleTestCase
{
    public function testAnEntityWithTimestampsNeedsLifecycleCallbacks(): void
    {
        $this->analyse([__DIR__.'/data/timestamps.php'], [
            ['App\Tests\PHPStan\Data\WithoutCallbacks uses TimestampsTrait: add #[ORM\HasLifecycleCallbacks], or updated_at never moves.', 17],
        ]);
    }

    protected function getRule(): Rule
    {
        return new TimestampsNeedLifecycleCallbacksRule();
    }
}
