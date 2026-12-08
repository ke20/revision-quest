<?php

declare(strict_types=1);

namespace App\Infrastructure\Http;

use Opis\JsonSchema\Errors\ErrorFormatter;
use Opis\JsonSchema\Errors\ValidationError;
use Opis\JsonSchema\Uri;
use Opis\JsonSchema\Validator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Yaml\Yaml;

/**
 * Les schémas du contrat (oas/schemas/*.yaml), lus tels quels (JSON Schema 2020-12) : la forme d'un corps trop riche
 * pour un Payload (sauvegarde partagée avec le jeu, lot d'événements), vérifiée sur le JSON reçu décodé en objets.
 */
final readonly class ContractSchema
{
    private Validator $validator;

    public function __construct(
        #[Autowire('%kernel.project_dir%/../oas/schemas')]
        private string $directory,
    ) {
        $this->validator = new Validator();
        $this->validator->setMaxErrors(5);
        // vérifier sans modifier : Opis remplirait sinon les champs absents qui ont un `default` (figureStyle)
        $this->validator->parser()->setOption('allowDefaults', false);
        $this->validator->resolver()?->registerProtocol('file', static fn (Uri $uri): mixed => Yaml::parseFile((string) $uri->path(), Yaml::PARSE_OBJECT_FOR_MAP));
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
