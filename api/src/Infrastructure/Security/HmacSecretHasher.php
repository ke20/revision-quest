<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Application\Port\SecretHasher;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * HMAC-SHA256 avec la clé APP_SECRET : un code court (8 caractères) volé en empreinte ne se retrouve pas par
 * force brute sans cette clé. Changer APP_SECRET rend inutilisables les clés d'appareil, les cartes et les codes en
 * cours : les appareils sont à relier de nouveau.
 */
final readonly class HmacSecretHasher implements SecretHasher
{
    public function __construct(
        #[Autowire('%kernel.secret%')]
        private string $key,
    ) {
    }

    public function hash(string $secret): string
    {
        return hash_hmac('sha256', $secret, $this->key);
    }
}
