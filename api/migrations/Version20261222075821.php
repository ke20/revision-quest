<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261222075821 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Chapitres écrits par les adultes et leurs destinataires (enfants, classes).';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE course (id UUID NOT NULL, title VARCHAR(80) NOT NULL, icon VARCHAR(16) NOT NULL, version INT NOT NULL, origin VARCHAR(10) NOT NULL, level VARCHAR(20) NOT NULL, subject VARCHAR(30) NOT NULL, content JSONB NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, author_id UUID DEFAULT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX course_author ON course (author_id)');
        $this->addSql('CREATE TABLE course_child (created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, course_id UUID NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (course_id, child_id))');
        $this->addSql('CREATE INDEX course_child_child ON course_child (child_id)');
        $this->addSql('CREATE INDEX IDX_CB1853C1591CC992 ON course_child (course_id)');
        $this->addSql('CREATE TABLE course_classroom (created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, course_id UUID NOT NULL, classroom_id UUID NOT NULL, PRIMARY KEY (course_id, classroom_id))');
        $this->addSql('CREATE INDEX course_classroom_classroom ON course_classroom (classroom_id)');
        $this->addSql('CREATE INDEX IDX_CBDC7031591CC992 ON course_classroom (course_id)');
        $this->addSql('ALTER TABLE course ADD CONSTRAINT FK_169E6FB9F675F31B FOREIGN KEY (author_id) REFERENCES adult (id) ON DELETE SET NULL NOT DEFERRABLE');
        $this->addSql('ALTER TABLE course_child ADD CONSTRAINT FK_CB1853C1591CC992 FOREIGN KEY (course_id) REFERENCES course (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE course_child ADD CONSTRAINT FK_CB1853C1DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE course_classroom ADD CONSTRAINT FK_CBDC7031591CC992 FOREIGN KEY (course_id) REFERENCES course (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE course_classroom ADD CONSTRAINT FK_CBDC70316278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE course DROP CONSTRAINT FK_169E6FB9F675F31B');
        $this->addSql('ALTER TABLE course_child DROP CONSTRAINT FK_CB1853C1591CC992');
        $this->addSql('ALTER TABLE course_child DROP CONSTRAINT FK_CB1853C1DD62C21B');
        $this->addSql('ALTER TABLE course_classroom DROP CONSTRAINT FK_CBDC7031591CC992');
        $this->addSql('ALTER TABLE course_classroom DROP CONSTRAINT FK_CBDC70316278D5A8');
        $this->addSql('DROP TABLE course');
        $this->addSql('DROP TABLE course_child');
        $this->addSql('DROP TABLE course_classroom');
    }
}
