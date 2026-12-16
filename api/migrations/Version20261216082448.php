<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261216082448 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Schéma complet : comptes adultes et leur rôle, enfants et leurs parents, invitations, appareils, cartes et codes de liaison, sauvegardes, événements et suivi par monde, classes, élèves rattachés, postes de classe et leurs codes.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE adult (id UUID NOT NULL, last_login_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, login_count INT NOT NULL, privacy_accepted_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, role VARCHAR(10) DEFAULT NULL, deletion_warned_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, email VARCHAR(254) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_1A2EF281E7927C74 ON adult (email)');
        $this->addSql('CREATE TABLE child (id UUID NOT NULL, deletion_requested_by UUID DEFAULT NULL, deletion_requested_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, pin_hash VARCHAR(255) DEFAULT NULL, pin_kind VARCHAR(10) DEFAULT NULL, pseudo VARCHAR(20) NOT NULL, level VARCHAR(20) NOT NULL, avatar VARCHAR(16) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE TABLE child_event (id UUID NOT NULL, type VARCHAR(10) NOT NULL, occurred_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, pack VARCHAR(153) NOT NULL, exercise UUID DEFAULT NULL, given VARCHAR(300) DEFAULT NULL, world VARCHAR(40) DEFAULT NULL, seconds INT DEFAULT NULL, answered INT DEFAULT NULL, correct INT DEFAULT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX idx_child_event_child_type_occurred ON child_event (child_id, type, occurred_at)');
        $this->addSql('CREATE INDEX IDX_68A8A834DD62C21B ON child_event (child_id)');
        $this->addSql('CREATE TABLE child_guardian (created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, adult_id UUID NOT NULL, PRIMARY KEY (child_id, adult_id))');
        $this->addSql('CREATE INDEX IDX_EE4F1DF1DD62C21B ON child_guardian (child_id)');
        $this->addSql('CREATE INDEX IDX_EE4F1DF17CEA3A6D ON child_guardian (adult_id)');
        $this->addSql('CREATE TABLE child_save (version INT NOT NULL, data JSONB NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (child_id))');
        $this->addSql('CREATE TABLE class_post_code (id UUID NOT NULL, expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, code_hash VARCHAR(64) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, classroom_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_D59FC8ACE7530879 ON class_post_code (code_hash)');
        $this->addSql('CREATE INDEX IDX_D59FC8AC6278D5A8 ON class_post_code (classroom_id)');
        $this->addSql('CREATE TABLE classroom (id UUID NOT NULL, subjects JSON DEFAULT NULL, name VARCHAR(60) NOT NULL, join_code VARCHAR(6) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, teacher_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX uniq_classroom_join_code ON classroom (join_code)');
        $this->addSql('CREATE INDEX IDX_497D309D41807E1D ON classroom (teacher_id)');
        $this->addSql('CREATE TABLE classroom_child (pin_failures INT DEFAULT 0 NOT NULL, name_key VARCHAR(120) NOT NULL, display_name VARCHAR(30) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, classroom_id UUID NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (classroom_id, child_id))');
        $this->addSql('CREATE UNIQUE INDEX uniq_classroom_child_name ON classroom_child (classroom_id, name_key)');
        $this->addSql('CREATE INDEX IDX_4E4CCBA06278D5A8 ON classroom_child (classroom_id)');
        $this->addSql('CREATE INDEX IDX_4E4CCBA0DD62C21B ON classroom_child (child_id)');
        $this->addSql('CREATE TABLE device (id UUID NOT NULL, last_sync_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, key_hash VARCHAR(64) NOT NULL, label VARCHAR(40) NOT NULL, shared BOOLEAN NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_92FB68E57BFB971 ON device (key_hash)');
        $this->addSql('CREATE TABLE device_child (failed_pin_attempts INT NOT NULL, unlocked_until TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, pin_required BOOLEAN NOT NULL, last_used_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, device_id UUID NOT NULL, child_id UUID NOT NULL, classroom_id UUID DEFAULT NULL, PRIMARY KEY (device_id, child_id))');
        $this->addSql('CREATE INDEX IDX_E436B44E94A4C7D4 ON device_child (device_id)');
        $this->addSql('CREATE INDEX IDX_E436B44EDD62C21B ON device_child (child_id)');
        $this->addSql('CREATE INDEX IDX_E436B44E6278D5A8 ON device_child (classroom_id)');
        $this->addSql('CREATE TABLE device_classroom (last_used_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, device_id UUID NOT NULL, classroom_id UUID NOT NULL, PRIMARY KEY (device_id, classroom_id))');
        $this->addSql('CREATE INDEX IDX_729D240C94A4C7D4 ON device_classroom (device_id)');
        $this->addSql('CREATE INDEX IDX_729D240C6278D5A8 ON device_classroom (classroom_id)');
        $this->addSql('CREATE TABLE invitation (id UUID NOT NULL, expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, email VARCHAR(254) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, invited_by_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX idx_invitation_email ON invitation (email)');
        $this->addSql('CREATE UNIQUE INDEX uniq_invitation_child_email ON invitation (child_id, email)');
        $this->addSql('CREATE INDEX IDX_F11D61A2DD62C21B ON invitation (child_id)');
        $this->addSql('CREATE INDEX IDX_F11D61A2A7B4A7E3 ON invitation (invited_by_id)');
        $this->addSql('CREATE TABLE login_card (failed_pin_attempts INT NOT NULL, issued_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, secret_hash VARCHAR(64) NOT NULL, code_hash VARCHAR(64) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (child_id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_D0661396B390A88D ON login_card (secret_hash)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_D0661396E7530879 ON login_card (code_hash)');
        $this->addSql('CREATE TABLE pairing_code (id UUID NOT NULL, expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, code_hash VARCHAR(64) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_D0ACCEDEE7530879 ON pairing_code (code_hash)');
        $this->addSql('CREATE INDEX IDX_D0ACCEDEDD62C21B ON pairing_code (child_id)');
        $this->addSql('CREATE TABLE world_progress (stars INT NOT NULL, accuracy DOUBLE PRECISION NOT NULL, completed BOOLEAN NOT NULL, first_completed_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, pack VARCHAR(153) NOT NULL, world VARCHAR(40) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, child_id UUID NOT NULL, PRIMARY KEY (child_id, pack, world))');
        $this->addSql('CREATE INDEX IDX_D7E1733FDD62C21B ON world_progress (child_id)');
        $this->addSql('ALTER TABLE child_event ADD CONSTRAINT FK_68A8A834DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE child_guardian ADD CONSTRAINT FK_EE4F1DF1DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE child_guardian ADD CONSTRAINT FK_EE4F1DF17CEA3A6D FOREIGN KEY (adult_id) REFERENCES adult (id) NOT DEFERRABLE');
        $this->addSql('ALTER TABLE child_save ADD CONSTRAINT FK_E057992CDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE class_post_code ADD CONSTRAINT FK_D59FC8AC6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom ADD CONSTRAINT FK_497D309D41807E1D FOREIGN KEY (teacher_id) REFERENCES adult (id) NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom_child ADD CONSTRAINT FK_4E4CCBA06278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE classroom_child ADD CONSTRAINT FK_4E4CCBA0DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44E94A4C7D4 FOREIGN KEY (device_id) REFERENCES device (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44EDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44E6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_classroom ADD CONSTRAINT FK_729D240C94A4C7D4 FOREIGN KEY (device_id) REFERENCES device (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_classroom ADD CONSTRAINT FK_729D240C6278D5A8 FOREIGN KEY (classroom_id) REFERENCES classroom (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE invitation ADD CONSTRAINT FK_F11D61A2DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE invitation ADD CONSTRAINT FK_F11D61A2A7B4A7E3 FOREIGN KEY (invited_by_id) REFERENCES adult (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE login_card ADD CONSTRAINT FK_D0661396DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE pairing_code ADD CONSTRAINT FK_D0ACCEDEDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE world_progress ADD CONSTRAINT FK_D7E1733FDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE child_event DROP CONSTRAINT FK_68A8A834DD62C21B');
        $this->addSql('ALTER TABLE child_guardian DROP CONSTRAINT FK_EE4F1DF1DD62C21B');
        $this->addSql('ALTER TABLE child_guardian DROP CONSTRAINT FK_EE4F1DF17CEA3A6D');
        $this->addSql('ALTER TABLE child_save DROP CONSTRAINT FK_E057992CDD62C21B');
        $this->addSql('ALTER TABLE class_post_code DROP CONSTRAINT FK_D59FC8AC6278D5A8');
        $this->addSql('ALTER TABLE classroom DROP CONSTRAINT FK_497D309D41807E1D');
        $this->addSql('ALTER TABLE classroom_child DROP CONSTRAINT FK_4E4CCBA06278D5A8');
        $this->addSql('ALTER TABLE classroom_child DROP CONSTRAINT FK_4E4CCBA0DD62C21B');
        $this->addSql('ALTER TABLE device_child DROP CONSTRAINT FK_E436B44E94A4C7D4');
        $this->addSql('ALTER TABLE device_child DROP CONSTRAINT FK_E436B44EDD62C21B');
        $this->addSql('ALTER TABLE device_child DROP CONSTRAINT FK_E436B44E6278D5A8');
        $this->addSql('ALTER TABLE device_classroom DROP CONSTRAINT FK_729D240C94A4C7D4');
        $this->addSql('ALTER TABLE device_classroom DROP CONSTRAINT FK_729D240C6278D5A8');
        $this->addSql('ALTER TABLE invitation DROP CONSTRAINT FK_F11D61A2DD62C21B');
        $this->addSql('ALTER TABLE invitation DROP CONSTRAINT FK_F11D61A2A7B4A7E3');
        $this->addSql('ALTER TABLE login_card DROP CONSTRAINT FK_D0661396DD62C21B');
        $this->addSql('ALTER TABLE pairing_code DROP CONSTRAINT FK_D0ACCEDEDD62C21B');
        $this->addSql('ALTER TABLE world_progress DROP CONSTRAINT FK_D7E1733FDD62C21B');
        $this->addSql('DROP TABLE adult');
        $this->addSql('DROP TABLE child');
        $this->addSql('DROP TABLE child_event');
        $this->addSql('DROP TABLE child_guardian');
        $this->addSql('DROP TABLE child_save');
        $this->addSql('DROP TABLE class_post_code');
        $this->addSql('DROP TABLE classroom');
        $this->addSql('DROP TABLE classroom_child');
        $this->addSql('DROP TABLE device');
        $this->addSql('DROP TABLE device_child');
        $this->addSql('DROP TABLE device_classroom');
        $this->addSql('DROP TABLE invitation');
        $this->addSql('DROP TABLE login_card');
        $this->addSql('DROP TABLE pairing_code');
        $this->addSql('DROP TABLE world_progress');
    }
}
