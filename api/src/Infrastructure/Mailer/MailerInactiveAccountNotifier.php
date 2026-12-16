<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use App\Application\Port\InactiveAccountNotifier;
use App\Domain\Account\Adult;
use App\Domain\Shared\Email as EmailAddress;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

final readonly class MailerInactiveAccountNotifier implements InactiveAccountNotifier
{
    public function __construct(
        private MailerInterface $mailer,
        private ParentSpaceUrl $parentSpace,
    ) {
    }

    public function deletionPlanned(EmailAddress $to, \DateTimeImmutable $deletionAt, bool $last, bool $teacher): void
    {
        $day = $deletionAt->setTimezone(new \DateTimeZone('Europe/Paris'))->format('d/m/Y');
        $years = (int) new \DateInterval(Adult::INACTIVE_FOR)->y;
        $lost = $teacher
            ? 'avec vos classes, leurs codes et les postes préparés pour elles (les parents des élèves en seront prévenus)'
            : 'avec les profils des enfants que vous êtes seul à suivre et leur progression';
        $subject = $last ? 'Dernier rappel : votre compte Révision Quest sera supprimé le '.$day : 'Votre compte Révision Quest sera supprimé le '.$day;

        $this->mailer->send(new Email()->to($to->value)->subject($subject)->text(<<<TEXT
            Bonjour,

            Vous ne vous êtes pas connecté à Révision Quest depuis près de {$years} ans. Pour ne pas garder de données
            inutiles, votre compte sera supprimé le {$day}, {$lost}.

            Pour le garder, il suffit de vous connecter avant cette date :

            {$this->parentSpace}

            Vous pouvez aussi télécharger toutes vos données depuis votre compte avant la suppression.
            TEXT));
    }
}
