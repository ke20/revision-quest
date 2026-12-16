<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\UpdateGrade;

use App\Domain\Grade\Day;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

/**
 * Les champs à changer, au moins un : absent, inchangé (la propriété reste non initialisée, ou son setter n'est pas
 * appelé). Null efface la moyenne de la classe et l'intitulé ; il est refusé pour les autres champs (400).
 */
final class UpdateGradePayload
{
    #[ValueObject(GradeSubject::class)]
    public string $subject;

    #[ValueObject(Day::class)]
    public string $date;

    public float $value;

    public float $outOf;

    public float $coefficient;

    public ?float $classAverage = null;

    #[ValueObject(GradeLabel::class)]
    public ?string $label = null;

    /** @var array<string, true> les champs qui peuvent valoir null, présents dans la requête */
    private array $given = [];

    public function setClassAverage(?float $classAverage): void
    {
        $this->classAverage = $classAverage;
        $this->given['classAverage'] = true;
    }

    public function setLabel(?string $label): void
    {
        $this->label = $label;
        $this->given['label'] = true;
    }

    /**
     * Le champ est dans la requête (null compris).
     */
    public function has(string $field): bool
    {
        if (\in_array($field, ['classAverage', 'label'], true)) {
            return isset($this->given[$field]);
        }

        return new \ReflectionProperty($this, $field)->isInitialized($this);
    }

    #[Assert\Callback]
    public function validateAtLeastOneField(ExecutionContextInterface $context): void
    {
        foreach (['subject', 'date', 'value', 'outOf', 'coefficient', 'classAverage', 'label'] as $field) {
            if ($this->has($field)) {
                return;
            }
        }
        $context->buildViolation('Indiquez au moins un champ à changer.')->addViolation();
    }
}
