<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261214221555 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Rôle du compte (adult.role : parent ou teacher, null tant qu\'il n\'est pas choisi à la première connexion).';
    }

    public function up(Schema $schema): void
    {
        // null : rôle pas encore choisi (première connexion)
        $this->addSql('ALTER TABLE adult ADD role VARCHAR(10) DEFAULT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE adult DROP role');
    }
}
