<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Problem;

use App\Domain\Account\AssistantToken;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Course\Course;
use App\Domain\Device\DeviceChild;
use App\Domain\Family\Child;
use App\Domain\Grade\Grade;

/**
 * Les types d'erreur propres à l'API (membre `type` d'un Problem Details), décrits dans le contrat oas/.
 */
enum ProblemType: string
{
    case Validation = '/problems/validation';
    case PrivacyNotAccepted = '/problems/privacy-not-accepted';
    case LastGuardian = '/problems/last-guardian';
    case WrongPin = '/problems/wrong-pin';
    case PinNotSet = '/problems/pin-not-set';
    case SaveConflict = '/problems/save-conflict';
    case TooManyChildren = '/problems/too-many-children';
    case AlreadyGuardian = '/problems/already-guardian';
    case TooManyGuardians = '/problems/too-many-guardians';
    case TooManyClassrooms = '/problems/too-many-classrooms';
    case ClassroomFull = '/problems/classroom-full';
    case ChildInTooManyClassrooms = '/problems/child-in-too-many-classrooms';
    case AlreadyInClassroom = '/problems/already-in-classroom';
    case DisplayNameTaken = '/problems/display-name-taken';
    case WrongRole = '/problems/wrong-role';
    case RoleLocked = '/problems/role-locked';
    case PupilBlocked = '/problems/pupil-blocked';
    case FamilyDevice = '/problems/family-device';
    case GradesUnavailable = '/problems/grades-unavailable';
    case TooManyGrades = '/problems/too-many-grades';
    case RecentLoginRequired = '/problems/recent-login-required';
    case TooManyCourses = '/problems/too-many-courses';
    case CourseConflict = '/problems/course-conflict';
    case TooManyAssistantTokens = '/problems/too-many-assistant-tokens';

    public function status(): int
    {
        return match ($this) {
            self::Validation => 400,
            self::PrivacyNotAccepted, self::WrongPin, self::WrongRole, self::PupilBlocked, self::RecentLoginRequired => 403,
            self::LastGuardian, self::PinNotSet, self::SaveConflict, self::TooManyChildren, self::AlreadyGuardian, self::TooManyGuardians,
            self::TooManyClassrooms, self::ClassroomFull, self::ChildInTooManyClassrooms, self::AlreadyInClassroom, self::DisplayNameTaken,
            self::RoleLocked, self::FamilyDevice, self::GradesUnavailable, self::TooManyGrades, self::TooManyCourses, self::CourseConflict,
            self::TooManyAssistantTokens => 409,
        };
    }

    public function title(): string
    {
        return match ($this) {
            self::Validation => Problem::title(400),
            self::PrivacyNotAccepted => 'Politique de confidentialité à accepter.',
            self::LastGuardian => 'Vous êtes le seul parent rattaché.',
            self::WrongPin => 'Code faux.',
            self::PinNotSet => 'Pas encore de code.',
            self::SaveConflict => 'La sauvegarde a changé sur un autre appareil.',
            self::TooManyChildren => 'Trop de profils d\'enfants.',
            self::AlreadyGuardian => 'Cette adresse est déjà celle d\'un parent de l\'enfant.',
            self::TooManyGuardians => 'Trop de parents pour cet enfant.',
            self::TooManyClassrooms => 'Trop de classes.',
            self::ClassroomFull => 'Cette classe est complète.',
            self::ChildInTooManyClassrooms => 'Cet enfant est dans trop de classes.',
            self::AlreadyInClassroom => 'L\'enfant est déjà dans cette classe.',
            self::DisplayNameTaken => 'Ce nom est déjà pris dans la classe.',
            self::WrongRole => 'Réservé à un autre type de compte.',
            self::RoleLocked => 'Le rôle de ce compte est fixé.',
            self::PupilBlocked => 'Bloqué sur les postes de la classe.',
            self::FamilyDevice => 'Cet appareil est un appareil familial.',
            self::GradesUnavailable => 'Les notes commencent en 6e.',
            self::TooManyGrades => 'Trop de notes dans cette année scolaire.',
            self::RecentLoginRequired => 'Connexion par lien e-mail demandée.',
            self::TooManyCourses => 'Trop de chapitres.',
            self::CourseConflict => 'Le chapitre a changé depuis sa lecture.',
            self::TooManyAssistantTokens => 'Trop de jetons d\'assistant.',
        };
    }

    public function detail(): ?string
    {
        return match ($this) {
            self::Validation => null,
            self::PrivacyNotAccepted => 'Acceptez d\'abord la politique de confidentialité, à la première connexion.',
            self::LastGuardian => 'Le dernier parent ne peut pas se retirer : supprimez le profil de l\'enfant à la place.',
            self::WrongPin => \sprintf('Après %d codes faux de suite, le profil est retiré de l\'appareil (ou la carte désactivée).', DeviceChild::MAX_PIN_ATTEMPTS),
            self::PinNotSet => 'Un parent fait d\'abord choisir son code à l\'enfant.',
            self::SaveConflict => 'Fusionner la copie actuelle (current) avec la sienne, puis la renvoyer.',
            self::TooManyChildren => \sprintf('Un adulte suit au plus %d enfants.', Child::MAX_PER_GUARDIAN),
            self::AlreadyGuardian => null,
            self::TooManyGuardians => \sprintf('Un enfant a au plus %d parents, invitations en attente comprises.', Child::MAX_GUARDIANS),
            self::TooManyClassrooms => \sprintf('Un adulte a au plus %d classes : supprimez celles des années passées.', Classroom::MAX_PER_TEACHER),
            self::ClassroomFull => \sprintf('Une classe a au plus %d élèves.', Classroom::MAX_CHILDREN),
            self::ChildInTooManyClassrooms => \sprintf('Un enfant est dans %d classes au plus : retirez-le d\'abord d\'une classe qu\'il a quittée.', Classroom::MAX_PER_CHILD),
            self::AlreadyInClassroom => null,
            self::DisplayNameTaken => 'Choisissez un autre nom, par exemple avec l\'initiale du nom de famille (Léo B.).',
            self::WrongRole => 'Un compte parent suit ses enfants, un compte enseignant ses classes (rôle choisi à la première connexion) : pour l\'autre rôle, ouvrez un second compte avec une autre adresse.',
            self::RoleLocked => 'Ce compte suit déjà un enfant, a déjà une classe ou a écrit un chapitre : ouvrez un autre compte, avec une autre adresse, pour l\'autre rôle.',
            self::PupilBlocked => \sprintf('Après %d codes faux de suite, l\'élève est bloqué sur les postes de la classe : son enseignant ou un parent choisit un nouveau code avec lui.', ClassroomChild::MAX_PIN_ATTEMPTS),
            self::FamilyDevice => 'Un appareil familial ne devient pas poste de classe : préparez un ordinateur de l\'école.',
            self::GradesUnavailable => 'Changez d\'abord le niveau de l\'enfant s\'il est passé au collège.',
            self::TooManyGrades => \sprintf('Une année scolaire a au plus %d notes : supprimez celles en double.', Grade::MAX_PER_YEAR),
            self::RecentLoginRequired => 'Par sécurité, supprimer le compte demande une connexion par lien e-mail : déconnectez-vous, puis reconnectez-vous avec un nouveau lien.',
            self::TooManyCourses => \sprintf('Un adulte écrit au plus %d chapitres : supprimez ceux qui ne servent plus.', Course::MAX_PER_AUTHOR),
            self::CourseConflict => 'Un autre parent l\'a modifié : reprenez depuis le chapitre actuel (current).',
            self::TooManyAssistantTokens => \sprintf('Un adulte a au plus %d jetons d\'assistant en cours : révoquez ceux qui ne servent plus.', AssistantToken::MAX_PER_ADULT),
        };
    }
}
