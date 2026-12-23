<?php

declare(strict_types=1);

namespace App\Domain\Course;

/**
 * Le contenu d'un chapitre (langue, informations du catalogue, documents, mondes), en texte JSON gardé tel quel : le
 * serveur ne le décode pas en tableau PHP (un objet vide redeviendrait une liste). Sa forme est vérifiée avant, contre
 * le schéma CourseContent du contrat ; le détail des exercices est vérifié par le jeu.
 */
final readonly class CourseContent implements \Stringable
{
    /** Taille maximale, en caractères du JSON, comme pour un cours de l'appareil (js/core/courses.js). */
    public const int MAX_CHARS = 300000;

    private function __construct(
        public string $json,
    ) {
    }

    /**
     * @throws \InvalidArgumentException pas un objet JSON avec `meta.title` et `meta.icon`, ou plus de MAX_CHARS
     */
    public static function fromJson(string $json): self
    {
        if (mb_strlen($json) > self::MAX_CHARS) {
            throw new \InvalidArgumentException(\sprintf('Le chapitre fait au plus %d caractères.', self::MAX_CHARS));
        }
        $content = new self($json);
        $content->meta();

        return $content;
    }

    /**
     * Valeur relue en base (PostgreSQL l'a déjà normalisée), sans revalidation.
     *
     * @internal types Doctrine seulement
     */
    public static function fromDatabase(string $json): self
    {
        return new self($json);
    }

    public function title(): string
    {
        return $this->meta()['title'];
    }

    public function icon(): string
    {
        return $this->meta()['icon'];
    }

    public function __toString(): string
    {
        return $this->json;
    }

    /**
     * @return array{title: string, icon: string}
     *
     * @throws \InvalidArgumentException
     */
    private function meta(): array
    {
        try {
            $data = json_decode($this->json, false, 512, \JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            throw new \InvalidArgumentException('Le chapitre doit être un objet JSON.');
        }
        $meta = $data instanceof \stdClass && isset($data->meta) && $data->meta instanceof \stdClass ? $data->meta : null;
        if (!$meta instanceof \stdClass || !\is_string($meta->title ?? null) || !\is_string($meta->icon ?? null)) {
            throw new \InvalidArgumentException('Le chapitre doit avoir meta.title et meta.icon.');
        }

        return ['title' => $meta->title, 'icon' => $meta->icon];
    }
}
