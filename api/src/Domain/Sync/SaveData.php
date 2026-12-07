<?php

declare(strict_types=1);

namespace App\Domain\Sync;

/**
 * La sauvegarde d'un enfant, en texte JSON gardé tel quel : le serveur ne la fusionne jamais et ne la décode pas en
 * tableau PHP (un objet vide redeviendrait une liste). Sa forme est vérifiée avant, contre le schéma ProfileSave du
 * contrat.
 */
final readonly class SaveData implements \Stringable
{
    /** Taille maximale d'une sauvegarde : 256 Ko. */
    public const int MAX_BYTES = 262144;

    private function __construct(
        public string $json,
    ) {
    }

    /**
     * @throws \InvalidArgumentException pas un objet JSON, ou plus de MAX_BYTES
     */
    public static function fromJson(string $json): self
    {
        if (\strlen($json) > self::MAX_BYTES) {
            throw new \InvalidArgumentException(\sprintf('La sauvegarde fait au plus %d octets.', self::MAX_BYTES));
        }
        if (!json_validate($json) || !str_starts_with(ltrim($json), '{')) {
            throw new \InvalidArgumentException('La sauvegarde doit être un objet JSON.');
        }

        return new self($json);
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

    public function __toString(): string
    {
        return $this->json;
    }
}
