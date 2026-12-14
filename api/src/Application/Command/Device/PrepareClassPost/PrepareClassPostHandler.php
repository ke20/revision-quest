<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PrepareClassPost;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Application\Service\DeviceLocator;
use App\Domain\Device\ClassPostCode;
use App\Domain\Device\ClassPostCodeRepository;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\Exception\FamilyDeviceException;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\Secret;
use Symfony\Component\Clock\Clock;

/**
 * Prépare un ordinateur de l'école comme poste d'une classe, avec le code de poste de son enseignant (une fois). Un
 * poste déjà préparé (poste partagé) garde sa clé et ajoute la classe : il en porte plusieurs (salle informatique,
 * CDI). Un appareil familial qui porte encore des enfants ne devient pas poste de classe ; vide, il est remplacé par un
 * nouveau poste, avec une nouvelle clé.
 */
final readonly class PrepareClassPostHandler implements CommandHandler
{
    public function __construct(
        private ClassPostCodeRepository $postCodes,
        private DeviceRepository $devices,
        private DeviceLocator $locator,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(PrepareClassPostInput $input): PrepareClassPostOutput
    {
        $code = $this->postCodes->findByHash($this->hasher->hash(Secret::normalizeCode($input->postCode)));
        if (!$code instanceof ClassPostCode || $code->isExpired()) {
            throw PairingNotFoundException::create();
        }
        $key = $input->deviceKey;
        $device = $this->locator->find($key);
        if ($device instanceof Device && !$device->isShared()) {
            if ([] !== $device->children()) {
                throw FamilyDeviceException::withId($device->id());
            }
            $this->devices->remove($device);
            $device = null;
        }
        if (!$key instanceof DeviceKey || !$device instanceof Device) {
            $key = DeviceKey::generate();
            $device = Device::register($this->hasher->hash($key->value), $input->label ?? DeviceLabel::postByDefault(Clock::get()->now()), true);
            $this->devices->add($device);
        }
        $device->addClassroom($code->classroom());
        $this->postCodes->remove($code);

        return new PrepareClassPostOutput($device->id(), $key, $code->classroom()->id());
    }
}
