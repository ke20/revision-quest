<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Course\Course;
use App\Domain\Course\CourseChild;
use App\Domain\Course\CourseClassroom;
use App\Domain\Course\CourseId;
use App\Domain\Course\CourseRepository;
use App\Domain\Course\Exception\CourseNotFoundException;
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
        $course = $this->visibleTo($adultId)
            ->andWhere('course.id = :id')
            ->setParameter('id', $id->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $course instanceof Course ? $course : throw CourseNotFoundException::withId($id);
    }

    public function findVisibleTo(AdultId $adultId): array
    {
        /** @var list<Course> */
        return $this->visibleTo($adultId)
            ->orderBy('course.updatedAt', 'DESC')
            ->addOrderBy('course.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findGivenTo(ChildId $childId, ClassroomId ...$classroomIds): array
    {
        $qb = $this->withRecipients();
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

        /** @var list<Course> */
        return $qb->where($condition)
            ->setParameter('child', $childId->value)
            ->orderBy('course.updatedAt', 'DESC')
            ->addOrderBy('course.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findByAuthor(AdultId $adultId): array
    {
        /** @var list<Course> */
        return $this->withRecipients()
            ->where('course.author = :adult')
            ->setParameter('adult', $adultId->value)
            ->orderBy('course.createdAt', 'ASC')
            ->addOrderBy('course.id', 'ASC')
            ->getQuery()
            ->getResult();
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
     * Les chapitres avec leur auteur et leurs destinataires (une requête, pas une par destinataire).
     */
    private function withRecipients(): QueryBuilder
    {
        return $this->createQueryBuilder('course')
            ->addSelect('author', 'rc', 'child', 'rk', 'classroom')
            ->leftJoin('course.author', 'author')
            ->leftJoin('course.children', 'rc')
            ->leftJoin('rc.child', 'child')
            ->leftJoin('course.classrooms', 'rk')
            ->leftJoin('rk.classroom', 'classroom');
    }

    /**
     * Les chapitres qu'un adulte voit : son auteur, un parent d'un enfant destinataire, un parent d'un élève d'une
     * classe destinataire.
     */
    private function visibleTo(AdultId $adultId): QueryBuilder
    {
        $qb = $this->withRecipients();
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
}
