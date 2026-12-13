<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La période (`days`) de la chaîne de requête : 7 ou 30 jours ; absente = tout l'historique. Partagée par les lectures
 * du suivi sur une période.
 */
final readonly class PeriodQuery
{
    public const array DAYS = [7, 30];

    public function __construct(
        #[Assert\Choice(choices: self::DAYS, message: 'Période de 7 ou 30 jours.')]
        public ?int $days = null,
    ) {
    }
}
