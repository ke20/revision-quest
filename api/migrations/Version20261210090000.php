<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261210090000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Exercices répondus et justes du premier coup par session de jeu (child_event.answered, child_event.correct).';
    }

    public function up(Schema $schema): void
    {
        // colonnes facultatives sans valeur par défaut : rien à réécrire dans la table
        $this->addSql('ALTER TABLE child_event ADD answered INT DEFAULT NULL');
        $this->addSql('ALTER TABLE child_event ADD correct INT DEFAULT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE child_event DROP answered');
        $this->addSql('ALTER TABLE child_event DROP correct');
    }
}
