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

    public function deletionRequested(EmailAddress $to, Pseudo $pseudo, \DateTimeImmutable $deleteAt): void
    {
        $paris = $deleteAt->setTimezone(new \DateTimeZone('Europe/Paris'));
        $when = $paris->format('d/m/Y').' à '.$paris->format('H').' h '.$paris->format('i');

        $this->send($to, \sprintf('Suppression demandée du profil « %s » sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            Un autre parent a demandé la suppression du profil « {$pseudo->value} » sur Révision Quest.

            Sans opposition de votre part, le profil sera supprimé le {$when} (heure de Paris), avec toute sa
            progression. Pour le garder, connectez-vous à Révision Quest et opposez-vous à la suppression depuis la fiche
            de l'enfant.
            TEXT);
    }

    public function deletionCancelled(EmailAddress $to, Pseudo $pseudo): void
    {
        $this->send($to, \sprintf('Suppression annulée du profil « %s » sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            La demande de suppression du profil « {$pseudo->value} » sur Révision Quest est annulée : le profil est
            gardé, avec toute sa progression.
            TEXT);
    }

    public function childDeleted(EmailAddress $to, Pseudo $pseudo): void
    {
        $this->send($to, \sprintf('Profil « %s » supprimé de Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            Le profil « {$pseudo->value} » a été supprimé de Révision Quest, avec toute sa progression : un autre parent
            l'avait demandé, et personne ne s'y est opposé pendant 14 jours.
            TEXT);
    }

    private function send(EmailAddress $to, string $subject, string $text): void
    {
        $this->mailer->send(new Email()->to($to->value)->subject($subject)->text($text));
    }
}
