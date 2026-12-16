<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261216121916 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Notes des enfants : notes des devoirs, moyennes recopiées du bulletin, périodes de l\'année scolaire réglées par un parent.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE grade (id UUID NOT NULL, school_year INT NOT NULL, date DATE NOT NULL, value DOUBLE PRECISION NOT NULL, out_of DOUBLE PRECISION NOT NULL, coefficient DOUBLE PRECISION NOT NULL, class_average DOUBLE PRECISION DEFAULT NULL, label VARCHAR(60) DEFAULT NULL, subject VARCHAR(30) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX grade_child_school_year ON grade (child_id, school_year)');
        $this->addSql('CREATE INDEX IDX_595AAE34DD62C21B ON grade (child_id)');
        $this->addSql('CREATE TABLE grading_year (kind VARCHAR(10) NOT NULL, ends JSON NOT NULL, school_year INT NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (child_id, school_year))');
        $this->addSql('CREATE INDEX IDX_9FA250C7DD62C21B ON grading_year (child_id)');
        $this->addSql('CREATE TABLE report_average (value DOUBLE PRECISION NOT NULL, class_average DOUBLE PRECISION DEFAULT NULL, school_year INT NOT NULL, period INT NOT NULL, subject VARCHAR(30) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (child_id, school_year, period, subject))');
        $this->addSql('CREATE INDEX IDX_C3DA5279DD62C21B ON report_average (child_id)');
        $this->addSql('ALTER TABLE grade ADD CONSTRAINT FK_595AAE34DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE grading_year ADD CONSTRAINT FK_9FA250C7DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE report_average ADD CONSTRAINT FK_C3DA5279DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE grade DROP CONSTRAINT FK_595AAE34DD62C21B');
        $this->addSql('ALTER TABLE grading_year DROP CONSTRAINT FK_9FA250C7DD62C21B');
        $this->addSql('ALTER TABLE report_average DROP CONSTRAINT FK_C3DA5279DD62C21B');
        $this->addSql('DROP TABLE grade');
        $this->addSql('DROP TABLE grading_year');
        $this->addSql('DROP TABLE report_average');
    }
}
