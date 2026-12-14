<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\SetClassroomChildPin;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * Le code tel que tapé ; ses règles dépendent du niveau de l'enfant (vérifiées par ChildPin).
 */
final readonly class SetClassroomChildPinPayload
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Length(max: 40)]
        public string $pin,
    ) {
    }
}
