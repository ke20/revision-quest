<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use Opis\JsonSchema\Errors\ErrorFormatter;
use Opis\JsonSchema\Errors\ValidationError;
use Opis\JsonSchema\Uri;
use Opis\JsonSchema\Validator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Yaml\Yaml;
use Symfony\Contracts\Cache\CacheInterface;

/**
 * Les schémas du contrat (oas/schemas/*.yaml), lus tels quels (JSON Schema 2020-12) : la forme d'un corps trop riche
 * pour un Payload (sauvegarde partagée avec le jeu, lot d'événements), vérifiée sur le JSON reçu décodé en objets.
 * Chaque fichier YAML lu est gardé dans le cache de l'app (clé : chemin et date du fichier), pour ne pas le relire et
 * le réanalyser à chaque requête.
 */
final readonly class ContractSchema
{
    private Validator $validator;

    public function __construct(
        #[Autowire('%kernel.project_dir%/../oas/schemas')]
        private string $directory,
        #[Autowire(service: 'cache.app')]
        ?CacheInterface $cache = null,
    ) {
        $this->validator = new Validator();
        $this->validator->setMaxErrors(5);
        // vérifier sans modifier : Opis remplirait sinon les champs absents qui ont un `default` (figureStyle)
        $this->validator->parser()->setOption('allowDefaults', false);
        $parse = static fn (string $path): mixed => Yaml::parseFile($path, Yaml::PARSE_OBJECT_FOR_MAP);
        $this->validator->resolver()?->registerProtocol('file', static function (Uri $uri) use ($parse, $cache): mixed {
            $path = (string) $uri->path();

            return $cache instanceof CacheInterface
                ? $cache->get('contract_schema_'.hash('xxh128', $path.'@'.filemtime($path)), static fn (): mixed => $parse($path))
                : $parse($path);
        });
    }

    /**
     * Les champs refusés, nommés comme dans le contrat (`data.state.xp`, `events[3].exercise`) ; vide si le corps suit
     * le schéma.
     *
     * @param mixed $data le JSON décodé en objets (json_decode sans tableaux associatifs)
     * @param string $schema fichier et pointeur dans oas/schemas (`profile-save.yaml#/ProfileSave`)
     * @param string $field le nom du champ qui porte $data (`data`), vide pour le corps entier
     *
     * @return list<array{field: string, message: string}>
     */
    public function violations(mixed $data, string $schema, string $field = ''): array
    {
        [$file, $pointer] = explode('#', $schema, 2) + [1 => ''];
        $path = realpath($this->directory.'/'.$file);
        if (false === $path) {
            throw new \RuntimeException(\sprintf('The contract schema "%s" is not readable in "%s".', $file, $this->directory));
        }
        $error = $this->validator->validate($data, (object) ['$ref' => 'file://'.$path.'#'.$pointer])->error();
        if (!$error instanceof ValidationError) {
            return [];
        }

        $violations = [];
        foreach (new ErrorFormatter()->format($error, false, static fn (ValidationError $error): string => $error->keyword()) as $jsonPointer => $keyword) {
            $violations[] = [
                'field' => $this->field($field, (string) $jsonPointer),
                'message' => \sprintf('Ne suit pas le format attendu (règle « %s »).', $keyword),
            ];
        }

        return $violations;
    }

    /**
     * `/state/xp` sous `data` : `data.state.xp` ; `/events/3/at` : `events[3].at`.
     */
    private function field(string $field, string $jsonPointer): string
    {
        foreach (explode('/', $jsonPointer) as $segment) {
            if ('' === $segment) {
                continue;
            }
            $segment = str_replace(['~1', '~0'], ['/', '~'], $segment);
            $field .= ctype_digit($segment) ? '['.$segment.']' : ('' === $field ? '' : '.').$segment;
        }

        return '' === $field ? '(corps)' : $field;
    }
}
