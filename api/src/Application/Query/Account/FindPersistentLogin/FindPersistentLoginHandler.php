<?php

declare(strict_types=1);

namespace App\Application\Query\Account\FindPersistentLogin;

use App\Application\Bus\QueryHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Account\Exception\PersistentLoginNotFoundException;
use App\Domain\Account\PersistentLoginRepository;

final readonly class FindPersistentLoginHandler implements QueryHandler
{
    public function __construct(
        private PersistentLoginRepository $logins,
        private SecretHasher $hasher,
    ) {
    }

    /**
     * @throws PersistentLoginNotFoundException
     */
    public function __invoke(FindPersistentLoginInput $input): PersistentLoginOutput
    {
        $login = $this->logins->findBySeriesHash($this->hasher->hash($input->series)) ?? throw PersistentLoginNotFoundException::create();

        return new PersistentLoginOutput(
            $login->adult()->email()->value,
            $login->tokenHash(),
            $login->lastUsedAt(),
            null !== $input->token && $login->accepts($this->hasher->hash($input->token)),
        );
    }
}
