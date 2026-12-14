<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261214213836 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Classes des enseignants (classroom : nom, matières, code pour les parents) et enfants rattachés par leurs parents (classroom_child : nom vu par l\'enseignant, unique dans la classe).';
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
            CREATE TABLE classroom (
                id UUID NOT NULL,
                subjects JSON DEFAULT NULL,
                name VARCHAR(60) NOT NULL,
                join_code VARCHAR(6) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                teacher_id UUID NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY uniq_classroom_join_code ON classroom (join_code)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_497D309D41807E1D ON classroom (teacher_id)');
        $this->addSql(<<<'SQL'
            CREATE TABLE classroom_child (
                name_key VARCHAR(120) NOT NULL,
                display_name VARCHAR(30) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                classroom_id UUID NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (classroom_id, child_id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY uniq_classroom_child_name ON classroom_child (classroom_id, name_key)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_4E4CCBA06278D5A8 ON classroom_child (classroom_id)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_4E4CCBA0DD62C21B ON classroom_child (child_id)');
        // tables neuves et vides : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE classroom ADD CONSTRAINT FK_497D309D41807E1D FOREIGN KEY (teacher_id) REFERENCES adult (id) NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom_child ADD CONSTRAINT FK_4E4CCBA06278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom_child ADD CONSTRAINT FK_4E4CCBA0DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE classroom_child');
        $this->addSql('DROP TABLE classroom');
    }
}
