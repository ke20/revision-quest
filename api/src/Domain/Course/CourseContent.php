<?php

declare(strict_types=1);

namespace App\Domain\Course;

/**
 * Le contenu d'un chapitre (langue, informations du catalogue, documents, mondes), en texte JSON : le serveur ne le
 * décode pas en tableau PHP (un objet vide redeviendrait une liste). La colonne est en jsonb : PostgreSQL garde les
 * valeurs mais pas le texte reçu (ordre des clés et espaces normalisés). Sa forme est vérifiée avant, contre le schéma
 * CourseContent du contrat ; le détail des exercices est vérifié par le jeu.
 */
final readonly class CourseContent implements \Stringable
{
    /** Taille maximale, en caractères du JSON, comme pour un cours de l'appareil (js/core/courses.js). */
    public const int MAX_CHARS = 300000;

    /** Refusé par le type jsonb de PostgreSQL, dans une valeur comme dans un nom de clé. */
    public const string NUL_MESSAGE = 'Le chapitre ne doit pas contenir de caractère nul (\\u0000).';

    private function __construct(
        public string $json,
    ) {
    }

    /**
     * @throws \InvalidArgumentException pas un objet JSON avec `meta.title` et `meta.icon`, plus de MAX_CHARS, ou un
     *                                   caractère nul (`\u0000`, refusé par le type jsonb de PostgreSQL)
     */
    public static function fromJson(string $json): self
    {
        if (mb_strlen($json) > self::MAX_CHARS) {
            throw new \InvalidArgumentException(\sprintf('Le chapitre fait au plus %d caractères.', self::MAX_CHARS));
        }
        // \u0000 précédé d'un nombre pair de barres obliques inverses : l'échappement d'un caractère nul, pas le texte
        // « \u0000 » écrit dans une chaîne
        if (str_contains($json, "\0") || 1 === preg_match('/(?<!\\\\)(?:\\\\\\\\)*\\\\u0000/i', $json)) {
            throw new \InvalidArgumentException(self::NUL_MESSAGE);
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
