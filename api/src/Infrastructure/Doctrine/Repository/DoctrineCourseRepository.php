<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Course\Course;
use App\Domain\Course\CourseChild;
use App\Domain\Course\CourseClassroom;
use App\Domain\Course\CourseId;
use App\Domain\Course\CourseOrigin;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\CourseNotFoundException;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Guardian;
use Doctrine\ORM\QueryBuilder;

/**
 * @extends DoctrineRepository<Course>
 */
final readonly class DoctrineCourseRepository extends DoctrineRepository implements CourseRepository
{
    public function getVisibleTo(CourseId $id, AdultId $adultId): Course
    {
        $courses = $this->seenBy($adultId, $this->withRecipients($this->visibleTo($adultId)
            ->andWhere('course.id = :id')
            ->setParameter('id', $id->value)));

        return $courses[0] ?? throw CourseNotFoundException::withId($id);
    }

    public function findVisibleTo(AdultId $adultId): array
    {
        return $this->seenBy($adultId, $this->withRecipients($this->visibleTo($adultId)
            ->orderBy('course.updatedAt', 'DESC')
            ->addOrderBy('course.id', 'ASC')));
    }

    public function findGivenTo(ChildId $childId, ClassroomId ...$classroomIds): array
    {
        $qb = $this->withAuthor();
        $toChild = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(CourseChild::class, 'gc')
            ->where('gc.course = course')
            ->andWhere('gc.child = :child');
        $condition = $qb->expr()->orX($qb->expr()->exists($toChild->getDQL()));
        if ([] !== $classroomIds) {
            $toClassroom = $this->entityManager->createQueryBuilder()
                ->select('1')
                ->from(CourseClassroom::class, 'gk')
                ->where('gk.course = course')
                ->andWhere('gk.classroom IN (:classrooms)');
            $condition->add($qb->expr()->exists($toClassroom->getDQL()));
            $qb->setParameter('classrooms', array_map(static fn (ClassroomId $id): string => $id->value, $classroomIds));
        }

        return $this->withRecipients($qb->where($condition)
            ->setParameter('child', $childId->value)
            ->orderBy('course.updatedAt', 'DESC')
            ->addOrderBy('course.id', 'ASC'));
    }

    public function findByAuthor(AdultId $adultId): array
    {
        return $this->withRecipients($this->withAuthor()
            ->where('course.author = :adult')
            ->setParameter('adult', $adultId->value)
            ->orderBy('course.createdAt', 'ASC')
            ->addOrderBy('course.id', 'ASC'));
    }

    public function findFamilyCoursesGivenBy(AdultId $authorId, ChildId $childId): array
    {
        $toChild = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(CourseChild::class, 'fc')
            ->where('fc.course = course')
            ->andWhere('fc.child = :child');
        $qb = $this->withAuthor();

        return $this->withRecipients($qb
            ->where('course.author = :adult')
            ->andWhere('course.origin = :family')
            ->andWhere($qb->expr()->exists($toChild->getDQL()))
            ->setParameter('adult', $authorId->value)
            ->setParameter('family', CourseOrigin::Family)
            ->setParameter('child', $childId->value)
            ->orderBy('course.createdAt', 'ASC')
            ->addOrderBy('course.id', 'ASC'));
    }

    public function countByAuthor(AdultId $adultId): int
    {
        return (int) $this->createQueryBuilder('course')
            ->select('COUNT(course.id)')
            ->where('course.author = :adult')
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function add(Course $course): void
    {
        $this->entityManager->persist($course);
    }

    public function remove(Course $course): void
    {
        $this->entityManager->remove($course);
    }

    protected function entityClass(): string
    {
        return Course::class;
    }

    /**
     * Les chapitres avec leur auteur : une ligne par chapitre (le contenu, jusqu'à CourseContent::MAX_CHARS, n'est lu
     * qu'une fois).
     */
    private function withAuthor(): QueryBuilder
    {
        return $this->createQueryBuilder('course')
            ->addSelect('author')
            ->leftJoin('course.author', 'author');
    }

    /**
     * Lit les chapitres, puis leurs destinataires en deux requêtes groupées (enfants et leurs parents, classes), qui
     * remplissent les collections des chapitres déjà lus sans relire leurs colonnes : ni produit cartésien entre
     * enfants et classes, ni requête par chapitre.
     *
     * @return list<Course>
     */
    private function withRecipients(QueryBuilder $courses): array
    {
        /** @var list<Course> $found */
        $found = $courses->getQuery()->getResult();
        if ([] === $found) {
            return [];
        }
        $ids = array_map(static fn (Course $course): string => $course->id()->value, $found);
        $this->entityManager->createQueryBuilder()
            ->select('PARTIAL course.{id}', 'rc', 'child', 'guardian')
            ->from(Course::class, 'course')
            ->leftJoin('course.children', 'rc')
            ->leftJoin('rc.child', 'child')
            ->leftJoin('child.guardians', 'guardian')
            ->where('course.id IN (:ids)')
            ->setParameter('ids', $ids)
            ->getQuery()
            ->getResult();
        $this->entityManager->createQueryBuilder()
            ->select('PARTIAL course.{id}', 'rk', 'classroom')
            ->from(Course::class, 'course')
            ->leftJoin('course.classrooms', 'rk')
            ->leftJoin('rk.classroom', 'classroom')
            ->where('course.id IN (:ids)')
            ->setParameter('ids', $ids)
            ->getQuery()
            ->getResult();

        return $found;
    }

    /**
     * Les chapitres qu'un adulte peut voir : son auteur, un parent d'un enfant destinataire, un parent d'un élève d'une
     * classe destinataire. Pour un chapitre d'enseignant donné à l'élève lui-même, la requête retient plus large :
     * seenBy() garde ensuite ceux qui parviennent à l'élève.
     */
    private function visibleTo(AdultId $adultId): QueryBuilder
    {
        $qb = $this->withAuthor();
        $guardedChild = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(CourseChild::class, 'vc')
            ->join(Guardian::class, 'vg', 'WITH', 'vg.child = vc.child')
            ->where('vc.course = course')
            ->andWhere('vg.adult = :adult');
        $guardedPupil = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(CourseClassroom::class, 'vk')
            ->join(ClassroomChild::class, 'vm', 'WITH', 'vm.classroom = vk.classroom')
            ->join(Guardian::class, 'vp', 'WITH', 'vp.child = vm.child')
            ->where('vk.course = course')
            ->andWhere('vp.adult = :adult');

        return $qb
            ->where($qb->expr()->orX(
                'course.author = :adult',
                $qb->expr()->exists($guardedChild->getDQL()),
                $qb->expr()->exists($guardedPupil->getDQL()),
            ))
            ->setParameter('adult', $adultId->value);
    }

    /**
     * Parmi les chapitres lus par visibleTo(), ceux que l'adulte voit : un chapitre d'enseignant donné à son enfant
     * lui-même seulement s'il lui parvient dans le jeu (Course::reachesChild() : classe de l'auteur qui a la matière,
     * comparée ici en PHP, car les matières d'une classe sont une liste JSON).
     *
     * @param list<Course> $courses lus avec leurs destinataires (withRecipients())
     *
     * @return list<Course>
     */
    private function seenBy(AdultId $adultId, array $courses): array
    {
        if ([] === $courses) {
            return [];
        }
        /** @var list<ClassroomChild> $found */
        $found = $this->entityManager->createQueryBuilder()
            ->select('m', 'c', 't')
            ->from(ClassroomChild::class, 'm')
            ->join('m.classroom', 'c')
            ->join('c.teacher', 't')
            ->join(Guardian::class, 'g', 'WITH', 'g.child = m.child')
            ->where('g.adult = :adult')
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getResult();
        $memberships = [];
        $classroomIds = [];
        foreach ($found as $membership) {
            $memberships[$membership->child()->id()->value][] = $membership;
            $classroomIds[$membership->classroom()->id()->value] = true;
        }

        return array_values(array_filter($courses, static fn (Course $course): bool => true === $course->author()?->id()->equals($adultId)
            || [] !== array_filter($course->classrooms(), static fn (Classroom $classroom): bool => isset($classroomIds[$classroom->id()->value]))
            || [] !== array_filter($course->children(), static fn (Child $child): bool => $child->isGuardian($adultId)
                && $course->reachesChild($child->id(), $memberships[$child->id()->value] ?? []))));
    }
}
