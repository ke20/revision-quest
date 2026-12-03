<?php

declare(strict_types=1);

namespace App\Tests\PHPStan;

use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping\HasLifecycleCallbacks;
use PhpParser\Node;
use PHPStan\Analyser\Scope;
use PHPStan\Node\InClassNode;
use PHPStan\Rules\Rule;
use PHPStan\Rules\RuleErrorBuilder;

/**
 * Une entité qui utilise TimestampsTrait porte #[ORM\HasLifecycleCallbacks] : sans lui, Doctrine ignore le PreUpdate du
 * trait sans erreur et updated_at ne bouge plus.
 *
 * @implements Rule<InClassNode>
 */
final class TimestampsNeedLifecycleCallbacksRule implements Rule
{
    public function getNodeType(): string
    {
        return InClassNode::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        $class = $node->getClassReflection();
        if (!$class->hasTraitUse(TimestampsTrait::class) || [] !== $class->getNativeReflection()->getAttributes(HasLifecycleCallbacks::class)) {
            return [];
        }

        return [
            RuleErrorBuilder::message(\sprintf('%s uses TimestampsTrait: add #[ORM\HasLifecycleCallbacks], or updated_at never moves.', $class->getName()))
                ->identifier('app.timestampsLifecycle')
                ->build(),
        ];
    }
}
