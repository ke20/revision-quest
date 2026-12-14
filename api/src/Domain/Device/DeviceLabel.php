<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Shared\StringValue;

/**
 * Le nom d'un appareil, donné par un parent (« Tablette chez papa »), sans espaces autour.
 */
final readonly class DeviceLabel implements StringValue, \Stringable
{
    public const int MAX_LENGTH = 40;

    private function __construct(
        public string $value,
    ) {
    }

    public static function fromString(string $value): self
    {
        if (!mb_check_encoding($value, 'UTF-8')) {
            throw new \InvalidArgumentException('Le nom contient un caractère invalide.');
        }
        $value = (string) preg_replace('/^[\s\p{Z}]+|[\s\p{Z}]+$/u', '', \Normalizer::normalize($value) ?: $value);
        if ('' === $value) {
            throw new \InvalidArgumentException('Le nom est obligatoire.');
        }
        if (mb_strlen($value) > self::MAX_LENGTH) {
            throw new \InvalidArgumentException(\sprintf('Le nom fait au plus %d caractères.', self::MAX_LENGTH));
        }
        // caractères de contrôle, sens d'écriture forcé, séparateurs de ligne ; les emoji (ZWJ, VS16) restent permis
        if (1 === preg_match('/[\p{Cc}\p{Co}\p{Cn}\p{Zl}\p{Zp}\x{202A}-\x{202E}\x{2066}-\x{2069}]/u', $value)) {
            throw new \InvalidArgumentException('Le nom contient un caractère invisible.');
        }

        return new self($value);
    }

    /**
     * Le nom d'un appareil relié sans nom : « Appareil du 06/12/2026 ».
     */
    public static function byDefault(\DateTimeImmutable $pairedAt): self
    {
        return new self('Appareil du '.$pairedAt->format('d/m/Y'));
    }

    /**
     * Le nom d'un poste de classe préparé sans nom : « Poste du 15/12/2026 ».
     */
    public static function postByDefault(\DateTimeImmutable $preparedAt): self
    {
        return new self('Poste du '.$preparedAt->format('d/m/Y'));
    }

    /**
     * Valeur relue en base, sans revalidation (règle changée depuis, retour arrière).
     *
     * @internal types Doctrine seulement
     */
    public static function fromDatabase(string $value): self
    {
        return new self($value);
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
