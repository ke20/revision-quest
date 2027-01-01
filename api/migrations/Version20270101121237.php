<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20270101121237 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Jetons d\'assistant des adultes (empreinte, libellé, expiration, dernier usage).';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE assistant_token (id UUID NOT NULL, expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, last_used_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, label VARCHAR(60) NOT NULL, token_hash VARCHAR(64) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, adult_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_622C63E3B3BC57DA ON assistant_token (token_hash)');
        $this->addSql('CREATE INDEX assistant_token_adult ON assistant_token (adult_id)');
        $this->addSql('ALTER TABLE assistant_token ADD CONSTRAINT FK_622C63E37CEA3A6D FOREIGN KEY (adult_id) REFERENCES adult (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE assistant_token DROP CONSTRAINT FK_622C63E37CEA3A6D');
        $this->addSql('DROP TABLE assistant_token');
    }
}
