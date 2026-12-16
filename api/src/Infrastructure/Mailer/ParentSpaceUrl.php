<?php

declare(strict_types=1);

namespace App\Infrastructure\Mailer;

use Symfony\Component\Routing\RequestContext;

/**
 * L'adresse de l'espace parents dans les e-mails, construite sur l'adresse publique du site
 * (framework.router.default_uri) : les e-mails partent du worker, hors de toute requête.
 */
final readonly class ParentSpaceUrl implements \Stringable
{
    public function __construct(
        private RequestContext $context,
    ) {
    }

    public function __toString(): string
    {
        $scheme = $this->context->getScheme();
        $port = 'https' === $scheme ? $this->context->getHttpsPort() : $this->context->getHttpPort();
        $defaultPort = 'https' === $scheme ? 443 : 80;

        return $scheme.'://'.$this->context->getHost().($port === $defaultPort ? '' : ':'.$port).$this->context->getBaseUrl().'/suivi/';
    }
}
