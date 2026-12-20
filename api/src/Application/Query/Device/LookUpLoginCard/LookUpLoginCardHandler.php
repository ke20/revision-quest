<?php

declare(strict_types=1);

namespace App\Application\Query\Device\LookUpLoginCard;

use App\Application\Bus\QueryHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Device\Secret;

/**
 * Le type du code qui va avec une carte de connexion, pour montrer le bon clavier avant la liaison. Aucun essai
 * compté : le code de l'enfant n'est pas demandé.
 */
final readonly class LookUpLoginCardHandler implements QueryHandler
{
    public function __construct(
        private LoginCardRepository $cards,
        private SecretHasher $hasher,
    ) {
    }

    /**
     * @throws PairingNotFoundException carte inconnue ou désactivée
     */
    public function __invoke(LookUpLoginCardInput $input): LookUpLoginCardOutput
    {
        $card = $this->cards->findByHash($this->hasher->hash(Secret::normalizeCard($input->card))) ?? throw PairingNotFoundException::create();

        return new LookUpLoginCardOutput($card->child()->pinKind()->value);
    }
}
