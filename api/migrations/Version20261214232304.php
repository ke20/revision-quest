<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261214232304 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Postes de classe : codes de poste des enseignants (class_post_code), classes portées par un poste (device_classroom), enfant relié par la liste de sa classe (device_child.classroom_id) et codes faux de suite d\'un élève sur les postes de sa classe (classroom_child.pin_failures).';
    }

    /**
     * CREATE INDEX CONCURRENTLY refuse de tourner dans une transaction.
     */
    public function isTransactional(): bool
    {
        return false;
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<'SQL'
            CREATE TABLE class_post_code (
                id UUID NOT NULL,
                expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                code_hash VARCHAR(64) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                classroom_id UUID NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_D59FC8ACE7530879 ON class_post_code (code_hash)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_D59FC8AC6278D5A8 ON class_post_code (classroom_id)');
        $this->addSql(<<<'SQL'
            CREATE TABLE device_classroom (
                last_used_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                device_id UUID NOT NULL,
                classroom_id UUID NOT NULL,
                PRIMARY KEY (device_id, classroom_id)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_729D240C94A4C7D4 ON device_classroom (device_id)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_729D240C6278D5A8 ON device_classroom (classroom_id)');
        // tables neuves et vides : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE class_post_code ADD CONSTRAINT FK_D59FC8AC6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_classroom ADD CONSTRAINT FK_729D240C94A4C7D4 FOREIGN KEY (device_id) REFERENCES device (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_classroom ADD CONSTRAINT FK_729D240C6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom_child ADD pin_failures INT DEFAULT 0 NOT NULL');
        // colonne nullable : null pour un enfant relié par une carte ou le code d'un parent
        $this->addSql('ALTER TABLE device_child ADD classroom_id UUID DEFAULT NULL');
        // table existante : la contrainte d'abord sans vérifier les lignes, puis vérifiée à part (pas de verrou long)
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44E6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE NOT VALID');
        $this->addSql('ALTER TABLE device_child VALIDATE CONSTRAINT FK_E436B44E6278D5A8');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_E436B44E6278D5A8 ON device_child (classroom_id)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP INDEX IDX_E436B44E6278D5A8');
        $this->addSql('ALTER TABLE device_child DROP CONSTRAINT FK_E436B44E6278D5A8');
        $this->addSql('ALTER TABLE device_child DROP classroom_id');
        $this->addSql('ALTER TABLE classroom_child DROP pin_failures');
        $this->addSql('DROP TABLE device_classroom');
        $this->addSql('DROP TABLE class_post_code');
    }
}
