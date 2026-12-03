<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use App\Domain\Shared\EntityId;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Controller\ValueResolverInterface;
use Symfony\Component\HttpKernel\ControllerMetadata\ArgumentMetadata;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

/**
 * Un paramètre de route typé par une classe d'id (`ChildId $childId`) arrive en objet valeur ; un id invalide : 404.
 */
final readonly class EntityIdValueResolver implements ValueResolverInterface
{
    /**
     * @return iterable<EntityId>
     */
    public function resolve(Request $request, ArgumentMetadata $argument): iterable
    {
        $type = $argument->getType();
        $value = $request->attributes->get($argument->getName());
        if (null === $type || !is_subclass_of($type, EntityId::class) || !\is_string($value)) {
            return [];
        }

        try {
            return [$type::fromString($value)];
        } catch (\InvalidArgumentException $exception) {
            throw new NotFoundHttpException(message: $exception->getMessage(), previous: $exception);
        }
    }
}
