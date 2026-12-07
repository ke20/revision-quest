<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Sync;

use Opis\JsonSchema\Errors\ErrorFormatter;
use Opis\JsonSchema\Errors\ValidationError;
use Opis\JsonSchema\Uri;
use Opis\JsonSchema\Validator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Yaml\Yaml;

/**
 * Le schéma ProfileSave du contrat (oas/schemas/profile-save.yaml), partagé avec le jeu : la forme d'une sauvegarde,
 * vérifiée avant de l'écrire. Le fichier YAML est lu tel quel (JSON Schema 2020-12).
 */
final readonly class ProfileSaveSchema
{
    private Validator $validator;

    public function __construct(
        #[Autowire('%kernel.project_dir%/../oas/schemas/profile-save.yaml')]
        private string $file,
    ) {
        $this->validator = new Validator();
        $this->validator->setMaxErrors(5);
        // vérifier sans modifier : Opis remplirait sinon les champs absents qui ont un `default` (figureStyle)
        $this->validator->parser()->setOption('allowDefaults', false);
        $this->validator->resolver()?->registerProtocol('file', static fn (Uri $uri): mixed => Yaml::parseFile((string) $uri->path(), Yaml::PARSE_OBJECT_FOR_MAP));
    }

    /**
     * Les champs refusés, nommés depuis `data` (`data.state.xp`) ; vide si la sauvegarde suit le schéma.
     *
     * @param mixed $data la sauvegarde décodée en objets (json_decode sans tableaux associatifs)
     *
     * @return list<array{field: string, message: string}>
     */
    public function violations(mixed $data): array
    {
        $file = realpath($this->file);
        if (false === $file) {
            throw new \RuntimeException(\sprintf('The save schema "%s" is not readable.', $this->file));
        }
        $error = $this->validator->validate($data, (object) ['$ref' => 'file://'.$file.'#/ProfileSave'])->error();
        if (!$error instanceof ValidationError) {
            return [];
        }

        $violations = [];
        foreach (new ErrorFormatter()->format($error, false, static fn (ValidationError $error): string => $error->keyword()) as $pointer => $keyword) {
            $violations[] = [
                'field' => rtrim('data'.str_replace('/', '.', (string) $pointer), '.'),
                'message' => \sprintf('Ne suit pas le format de la sauvegarde (règle « %s »).', $keyword),
            ];
        }

        return $violations;
    }
}
