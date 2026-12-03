<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use App\Application\Port\ChildDeletionNotifier;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email as EmailAddress;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

final readonly class MailerChildDeletionNotifier implements ChildDeletionNotifier
{
    public function __construct(
        private MailerInterface $mailer,
    ) {
    }

    public function notify(EmailAddress $to, Pseudo $pseudo, \DateTimeImmutable $deleteAt): void
    {
        $date = $deleteAt->setTimezone(new \DateTimeZone('Europe/Paris'))->format('d/m/Y');

        $this->mailer->send(new Email()
            ->to($to->value)
            ->subject(\sprintf('Suppression demandée du profil « %s » sur Révision Quest', $pseudo->value))
            ->text(<<<TEXT
                Bonjour,

                Un autre parent a demandé la suppression du profil « {$pseudo->value} » sur Révision Quest.

                Sans opposition de votre part, le profil sera supprimé le {$date}, avec toute sa progression.
                Pour le garder, connectez-vous à Révision Quest et opposez-vous à la suppression depuis la fiche de
                l'enfant.
                TEXT));
    }
}
