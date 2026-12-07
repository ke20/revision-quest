<?php

declare(strict_types=1);

namespace App\Application\Query\Sync\GetSave;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Sync\SaveOutput;
use App\Application\Service\DeviceLocator;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\ChildSaveRepository;

/**
 * La copie du serveur d'un enfant relié à l'appareil de cette clé, et déverrouillé si son code est demandé.
 */
final readonly class GetSaveHandler implements QueryHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ChildSaveRepository $saves,
    ) {
    }

    public function __invoke(GetSaveInput $input): GetSaveOutput
    {
        $this->locator->get($input->deviceKey)->assertUnlocked($input->childId);
        $save = $this->saves->findByChild($input->childId);

        return new GetSaveOutput($save instanceof ChildSave ? SaveOutput::of($save) : null);
    }
}
