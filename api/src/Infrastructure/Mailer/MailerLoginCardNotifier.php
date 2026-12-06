<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use App\Application\Port\LoginCardNotifier;
use App\Domain\Device\LoginCard;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email as EmailAddress;
use Psr\Log\LoggerInterface;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

final readonly class MailerLoginCardNotifier implements LoginCardNotifier
{
    public function __construct(
        private MailerInterface $mailer,
        private LoggerInterface $logger,
    ) {
    }

    public function cardDisabled(EmailAddress $to, Pseudo $pseudo): void
    {
        $attempts = LoginCard::MAX_PIN_ATTEMPTS;
        $email = new Email()
            ->to($to->value)
            ->subject(\sprintf('Carte de connexion de « %s » désactivée sur Révision Quest', $pseudo->value))
            ->text(<<<TEXT
                Bonjour,

                Quelqu'un a tapé {$attempts} fois de suite un code faux avec la carte de connexion de « {$pseudo->value} ». Par
                précaution, cette carte ne marche plus : elle a peut-être été perdue ou prise par quelqu'un d'autre.

                Les appareils déjà reliés le restent. Pour une nouvelle carte, connectez-vous à Révision Quest et
                créez-la depuis la fiche de l'enfant ; vous pouvez aussi y changer son code.
                TEXT);
        // la carte est déjà désactivée : un e-mail qui ne part pas est journalisé, sans faire échouer la requête
        try {
            $this->mailer->send($email);
        } catch (TransportExceptionInterface $exception) {
            $this->logger->error('Login card disabled: e-mail not sent.', ['exception' => $exception]);
        }
    }
}
