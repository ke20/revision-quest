<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Problem;

use App\Domain\Account\Exception\AdultNotFoundException;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;
use App\Domain\Account\Exception\RoleLockedException;
use App\Domain\Account\Exception\TooManyAssistantTokensException;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Classroom\Exception\AlreadyInClassroomException;
use App\Domain\Classroom\Exception\ChildInTooManyClassroomsException;
use App\Domain\Classroom\Exception\ClassroomFullException;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\DisplayNameTakenException;
use App\Domain\Classroom\Exception\PupilBlockedException;
use App\Domain\Classroom\Exception\TooManyClassroomsException;
use App\Domain\Course\Exception\CourseNotFoundException;
use App\Domain\Course\Exception\CourseReadOnlyException;
use App\Domain\Course\Exception\InvalidCourseException;
use App\Domain\Course\Exception\TooManyCoursesException;
use App\Domain\Device\Exception\ChildNotLinkedException;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\DeviceNotFoundException;
use App\Domain\Device\Exception\FamilyDeviceException;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\Exception\AlreadyGuardianException;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Exception\InvalidPinException;
use App\Domain\Family\Exception\InvitationNotFoundException;
use App\Domain\Family\Exception\LastGuardianException;
use App\Domain\Family\Exception\PinNotSetException;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Family\Exception\TooManyChildrenException;
use App\Domain\Family\Exception\TooManyGuardiansException;
use App\Domain\Grade\Exception\GradeNotFoundException;
use App\Domain\Grade\Exception\GradesUnavailableException;
use App\Domain\Grade\Exception\InvalidGradeException;
use App\Domain\Grade\Exception\TooManyGradesException;
use Psr\Log\LoggerInterface;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\Validator\ConstraintViolationInterface;
use Symfony\Component\Validator\Exception\ValidationFailedException;

/**
 * Toute erreur sous /api devient un Problem Details. Le message d'une exception interne n'est jamais montré.
 */
#[AsEventListener(event: KernelEvents::EXCEPTION, priority: -64)]
final readonly class ProblemExceptionListener
{
    public function __construct(
        private LoggerInterface $logger,
    ) {
    }

    public function __invoke(ExceptionEvent $event): void
    {
        if (!str_starts_with($event->getRequest()->getPathInfo(), '/api/')) {
            return;
        }

        $exception = $event->getThrowable();

        $domainProblem = $this->domainProblem($exception);
        if ($domainProblem instanceof JsonResponse) {
            $event->setResponse($domainProblem);

            return;
        }

        if (!$exception instanceof HttpExceptionInterface) {
            $this->logger->error('Unhandled exception in the API.', ['exception' => $exception]);
            $event->setResponse(Problem::response(500));

            return;
        }

        $status = $exception->getStatusCode();
        /** @var array<string, string> $headers */
        $headers = array_map(strval(...), array_intersect_key($exception->getHeaders(), ['Retry-After' => true, 'Allow' => true]));

        $validation = $exception->getPrevious();
        if ($validation instanceof ValidationFailedException) {
            $event->setResponse(Problem::of(ProblemType::Validation, ['violations' => $this->violations($validation)], $headers));

            return;
        }

        // 422 : le contrat n'en a pas, une donnée refusée est un 400
        $event->setResponse(Problem::response(422 === $status ? 400 : $status, $headers));
    }

    /**
     * Les règles du domaine refusées, en réponses prévues par le contrat.
     */
    private function domainProblem(\Throwable $exception): ?JsonResponse
    {
        return match (true) {
            // le compte a été supprimé pendant que la session était ouverte
            $exception instanceof AdultNotFoundException => Problem::response(401),
            // l'enfant n'existe pas ou n'est pas visible pour cet adulte : on ne révèle pas qu'il existe
            $exception instanceof ChildNotFoundException => Problem::response(404),
            // pas de clé d'appareil, ou une clé inconnue
            $exception instanceof UnknownDeviceException => Problem::response(401),
            // appareil reconnu, mais pas relié à cet enfant
            $exception instanceof ChildNotLinkedException => Problem::response(403),
            // l'appareil n'existe pas ou n'est relié à aucun enfant de cet adulte
            $exception instanceof DeviceNotFoundException => Problem::response(404),
            // code ou carte inconnu, expiré ou déjà utilisé : même réponse dans tous les cas
            $exception instanceof PairingNotFoundException => Problem::response(404),
            // action refusée par le mode de l'appareil, ou enfant verrouillé sur un poste partagé
            $exception instanceof DeviceActionRefusedException => Problem::response(403),
            $exception instanceof PinNotSetException => Problem::of(ProblemType::PinNotSet),
            // un code qui ne suit pas les règles de son type : refusé comme un champ invalide
            $exception instanceof InvalidPinException => Problem::of(ProblemType::Validation, ['violations' => [['field' => 'pin', 'message' => $exception->getMessage()]]]),
            $exception instanceof PrivacyNotAcceptedException => Problem::of(ProblemType::PrivacyNotAccepted),
            $exception instanceof WrongRoleException => Problem::of(ProblemType::WrongRole),
            $exception instanceof RoleLockedException => Problem::of(ProblemType::RoleLocked),
            $exception instanceof LastGuardianException => Problem::of(ProblemType::LastGuardian),
            $exception instanceof TooManyChildrenException => Problem::of(ProblemType::TooManyChildren),
            // invitation inconnue, échue, ou pour une autre adresse : même réponse dans tous les cas
            $exception instanceof InvitationNotFoundException => Problem::response(404),
            $exception instanceof AlreadyGuardianException => Problem::of(ProblemType::AlreadyGuardian),
            $exception instanceof TooManyGuardiansException => Problem::of(ProblemType::TooManyGuardians),
            // classe inconnue, d'un autre enseignant, code inconnu, ou enfant pas dans la classe : même réponse
            $exception instanceof ClassroomNotFoundException => Problem::response(404),
            $exception instanceof TooManyClassroomsException => Problem::of(ProblemType::TooManyClassrooms),
            $exception instanceof ClassroomFullException => Problem::of(ProblemType::ClassroomFull),
            $exception instanceof ChildInTooManyClassroomsException => Problem::of(ProblemType::ChildInTooManyClassrooms),
            $exception instanceof AlreadyInClassroomException => Problem::of(ProblemType::AlreadyInClassroom),
            $exception instanceof DisplayNameTakenException => Problem::of(ProblemType::DisplayNameTaken),
            $exception instanceof PupilBlockedException => Problem::of(ProblemType::PupilBlocked),
            $exception instanceof FamilyDeviceException => Problem::of(ProblemType::FamilyDevice),
            $exception instanceof GradesUnavailableException => Problem::of(ProblemType::GradesUnavailable),
            $exception instanceof TooManyGradesException => Problem::of(ProblemType::TooManyGrades),
            // note inconnue, ou d'un autre enfant : même réponse
            $exception instanceof GradeNotFoundException => Problem::response(404),
            // une note, une moyenne ou une période qui ne suit pas ses règles : refusée comme un champ invalide
            $exception instanceof InvalidGradeException => Problem::of(ProblemType::Validation, ['violations' => [['field' => $exception->field, 'message' => $exception->getMessage()]]]),
            // chapitre inconnu, ou invisible pour cet adulte ou cet enfant : même réponse
            $exception instanceof CourseNotFoundException => Problem::response(404),
            $exception instanceof CourseReadOnlyException => Problem::response(403),
            $exception instanceof TooManyCoursesException => Problem::of(ProblemType::TooManyCourses),
            $exception instanceof TooManyAssistantTokensException => Problem::of(ProblemType::TooManyAssistantTokens),
            // un jeton d'un autre adulte : on ne révèle pas qu'il existe
            $exception instanceof AssistantTokenNotFoundException => Problem::response(404),
            // un chapitre ou des destinataires qui ne suivent pas les règles : refusés comme un champ invalide
            $exception instanceof InvalidCourseException => Problem::of(ProblemType::Validation, ['violations' => [['field' => $exception->field, 'message' => $exception->getMessage()]]]),
            default => null,
        };
    }

    /**
     * @return list<array{field: string, message: string}>
     */
    private function violations(ValidationFailedException $exception): array
    {
        return array_values(array_map(
            static fn (ConstraintViolationInterface $violation): array => [
                'field' => $violation->getPropertyPath(),
                'message' => (string) $violation->getMessage(),
            ],
            iterator_to_array($exception->getViolations()),
        ));
    }
}
