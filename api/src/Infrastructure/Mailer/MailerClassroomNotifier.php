<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use App\Application\Port\ClassroomNotifier;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email as EmailAddress;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

/**
 * L'adresse de l'espace parents est construite sur le nom d'hôte de la requête, limité par framework.trusted_hosts.
 */
final readonly class MailerClassroomNotifier implements ClassroomNotifier
{
    public function __construct(
        private MailerInterface $mailer,
        private RequestStack $requests,
    ) {
    }

    public function childJoined(EmailAddress $to, Pseudo $pseudo, string $byHint, string $classroomName, string $teacherHint, ?array $subjects): void
    {
        $what = null === $subjects
            ? 'dans toutes les matières'
            : (1 === \count($subjects) ? 'en ' : 'dans ces matières : ').implode(', ', array_map(static fn (Subject $subject): string => $subject->label(), $subjects));

        $this->send($to, \sprintf('« %s » rattaché à une classe sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            Un autre parent ({$byHint}) a rattaché « {$pseudo->value} » à la classe « {$classroomName} » sur Révision
            Quest. Son enseignant ({$teacherHint}) voit maintenant sa progression {$what}, à partir d'aujourd'hui.

            Vous pouvez retirer l'enfant de cette classe depuis sa fiche dans l'espace parents :
            {$this->space()}
            TEXT);
    }

    public function childLeft(EmailAddress $to, Pseudo $pseudo, string $byHint, string $classroomName, string $teacherHint): void
    {
        $this->send($to, \sprintf('« %s » retiré d\'une classe sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            Un autre parent ({$byHint}) a retiré « {$pseudo->value} » de la classe « {$classroomName} » sur Révision
            Quest. Son enseignant ({$teacherHint}) ne voit plus sa progression.
            TEXT);
    }

    public function childRemoved(EmailAddress $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void
    {
        $this->send($to, \sprintf('« %s » retiré d\'une classe sur Révision Quest', $pseudo->value), <<<TEXT
            Bonjour,

            L'enseignant de la classe « {$classroomName} » ({$teacherHint}) a retiré « {$pseudo->value} » de sa classe
            sur Révision Quest : il ne voit plus sa progression.

            Si c'est une erreur, demandez-lui le code de la classe pour y rattacher l'enfant de nouveau.
            TEXT);
    }

    public function classroomDeleted(EmailAddress $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void
    {
        $this->send($to, \sprintf('Classe « %s » supprimée de Révision Quest', $classroomName), <<<TEXT
            Bonjour,

            L'enseignant ({$teacherHint}) a supprimé la classe « {$classroomName} » sur Révision Quest. Il ne voit plus
            la progression de « {$pseudo->value} » ; le profil de l'enfant et sa progression restent.
            TEXT);
    }

    public function pupilBlocked(EmailAddress $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void
    {
        $this->send($to, \sprintf('« %s » bloqué sur les postes de sa classe', $pseudo->value), <<<TEXT
            Bonjour,

            Sur un ordinateur de la classe « {$classroomName} », le code de « {$pseudo->value} » a été tapé faux
            5 fois de suite. Par prudence, l'enfant ne peut plus ouvrir sa partie sur les postes de cette classe.

            Pour le débloquer, choisissez un nouveau code avec lui depuis l'espace parents, ou demandez à son
            enseignant ({$teacherHint}) de le faire en classe :
            {$this->space()}
            TEXT);
    }

    public function pupilPinChanged(EmailAddress $to, Pseudo $pseudo, string $classroomName, string $teacherHint): void
    {
        $this->send($to, \sprintf('Nouveau code pour « %s »', $pseudo->value), <<<TEXT
            Bonjour,

            L'enseignant de la classe « {$classroomName} » ({$teacherHint}) a choisi un nouveau code avec
            « {$pseudo->value} » sur Révision Quest. C'est le code de l'enfant, le même à la maison : l'ancien ne
            marche plus.

            Si besoin, vous pouvez en choisir un autre avec lui depuis l'espace parents :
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
