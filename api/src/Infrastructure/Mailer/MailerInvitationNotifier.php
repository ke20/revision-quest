<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use App\Application\Port\InvitationNotifier;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email as EmailAddress;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

/**
 * L'adresse de l'espace parents est construite sur le nom d'hôte de la requête, limité par framework.trusted_hosts.
 */
final readonly class MailerInvitationNotifier implements InvitationNotifier
{
    public function __construct(
        private MailerInterface $mailer,
        private RequestStack $requests,
    ) {
    }

    public function invited(EmailAddress $to, Pseudo $pseudo, string $invitedByHint, \DateTimeImmutable $expiresAt): void
    {
        $paris = $expiresAt->setTimezone(new \DateTimeZone('Europe/Paris'));
        $until = $paris->format('d/m/Y').' à '.$paris->format('H').' h '.$paris->format('i');
        $space = $this->space();

        $this->send($to, \sprintf('Invitation à suivre « %s » sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            Un parent ({$invitedByHint}) vous invite à suivre la progression de « {$pseudo->value} » sur Révision Quest,
            avec les mêmes droits que lui.

            Pour accepter, connectez-vous à l'espace parents avec cette adresse e-mail : l'invitation vous y attend
            jusqu'au {$until} (heure de Paris).

            {$space}

            Si vous ne connaissez pas ce parent, ignorez ce message : rien ne se passe sans vous.
            TEXT);
    }

    public function guardianJoined(EmailAddress $to, Pseudo $pseudo, string $newGuardianHint): void
    {
        $this->send($to, \sprintf('Un autre parent suit « %s » sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            {$newGuardianHint} a accepté l'invitation et suit maintenant « {$pseudo->value} » sur Révision Quest, avec les
            mêmes droits que vous.

            Si personne ne l'a invité, connectez-vous à l'espace parents pour voir les parents de l'enfant :
            {$this->space()}
            TEXT);
    }

    private function space(): string
    {
        return ($this->requests->getMainRequest()?->getSchemeAndHttpHost() ?? '').'/suivi/';
    }

    private function send(EmailAddress $to, string $subject, string $text): void
    {
        $this->mailer->send(new Email()->to($to->value)->subject($subject)->text($text));
    }
}
