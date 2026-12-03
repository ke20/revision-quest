<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\UpdateChild;

use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

/**
 * Les champs à changer, au moins un : absent, inchangé ; null refusé (400). Un champ absent reste non initialisé.
 */
final class UpdateChildPayload
{
    #[ValueObject(Pseudo::class)]
    public string $pseudo;

    #[ValueObject(Level::class)]
    public string $level;

    #[ValueObject(Avatar::class)]
    public string $avatar;

    #[Assert\Callback]
    public function validateAtLeastOneField(ExecutionContextInterface $context): void
    {
        if (!isset($this->pseudo) && !isset($this->level) && !isset($this->avatar)) {
            $context->buildViolation('Indiquez au moins un champ à changer : pseudo, level ou avatar.')->addViolation();
        }
    }
}
