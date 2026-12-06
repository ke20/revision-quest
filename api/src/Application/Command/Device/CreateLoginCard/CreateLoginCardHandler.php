<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreateLoginCard;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Device\LoginCard;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Device\Secret;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Exception\PinNotSetException;

/**
 * Crée la carte de connexion de l'enfant, ou la régénère : l'ancienne ne marche plus. L'enfant doit d'abord avoir un
 * code, sans lequel la carte ne sert pas.
 */
final readonly class CreateLoginCardHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private LoginCardRepository $cards,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(CreateLoginCardInput $input): CreateLoginCardOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        if (!$child->hasPin()) {
            throw PinNotSetException::for($child->id());
        }
        $secret = Secret::token();
        $code = Secret::unusedCode(LoginCard::CODE_LENGTH, fn (string $code): bool => $this->cards->findByHash($this->hasher->hash($code)) instanceof LoginCard);
        $card = $this->cards->findByChild($child->id());
        if ($card instanceof LoginCard) {
            $card->renew($this->hasher->hash($secret), $this->hasher->hash($code));
        } else {
            $card = LoginCard::issue($child, $this->hasher->hash($secret), $this->hasher->hash($code));
            $this->cards->add($card);
        }

        return new CreateLoginCardOutput($secret, $code, $card->issuedAt());
    }
}
