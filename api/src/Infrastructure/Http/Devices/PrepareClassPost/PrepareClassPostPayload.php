<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\PrepareClassPost;

use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Le code de poste de l'enseignant, tel que tapé ; le nom d'un poste pas encore relié. Un champ absent reste non
 * initialisé ; null refusé (400).
 */
final class PrepareClassPostPayload
{
    #[Assert\NotBlank]
    #[Assert\Regex('/^[A-HJ-NP-Za-hj-np-z2-9]{4}[ -]?[A-HJ-NP-Za-hj-np-z2-9]{4}\z/', message: 'Le code fait 8 caractères : lettres et chiffres, sans 0, O, 1 ni I.')]
    public string $postCode;

    #[ValueObject(DeviceLabel::class)]
    public string $label;
}
