<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;
use Symfony\Component\Validator\Exception\UnexpectedValueException;

/**
 * Construit l'objet valeur ; son refus devient une violation avec son message.
 */
final class ValueObjectValidator extends ConstraintValidator
{
    public function validate(mixed $value, Constraint $constraint): void
    {
        if (!$constraint instanceof ValueObject) {
            throw new UnexpectedTypeException($constraint, ValueObject::class);
        }
        if (null === $value) {
            return;
        }
        if (!\is_string($value)) {
            throw new UnexpectedValueException($value, 'string');
        }

        try {
            $constraint->class::fromString($value);
        } catch (\InvalidArgumentException $exception) {
            $this->context->buildViolation($exception->getMessage())->addViolation();
        }
    }
}
