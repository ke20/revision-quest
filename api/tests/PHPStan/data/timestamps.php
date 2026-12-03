<?php

declare(strict_types=1);

namespace App\Tests\PHPStan\Data;

use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\HasLifecycleCallbacks]
class WithCallbacks
{
    use TimestampsTrait;
}

#[ORM\Entity]
class WithoutCallbacks
{
    use TimestampsTrait;
}

class WithoutTimestamps
{
}
