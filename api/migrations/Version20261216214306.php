<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261216214306 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Nombre d\'e-mails d\'avertissement envoyés à un compte sans connexion, avant sa suppression.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE adult ADD deletion_warnings INT DEFAULT 0 NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE adult DROP deletion_warnings');
    }
}
