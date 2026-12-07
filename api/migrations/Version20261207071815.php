<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261207071815 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Copie du serveur de la sauvegarde de chaque enfant, avec son numéro de version (child_save).';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<'SQL'
            CREATE TABLE child_save (
                version INT NOT NULL,
                data JSONB NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (child_id)
            )
        SQL);
        // table neuve et vide : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE child_save ADD CONSTRAINT FK_E057992CDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE child_save');
    }
}
