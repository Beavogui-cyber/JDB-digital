CREATE TABLE IF NOT EXISTS demandes (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    cle_import BINARY(32) NOT NULL UNIQUE,
    recue_le DATETIME(6) NULL,
    importee_le TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    type_de_projet VARCHAR(80) NULL,
    prestation VARCHAR(160) NULL,
    activite VARCHAR(200) NULL,
    ville VARCHAR(120) NULL,
    nom VARCHAR(160) NULL,
    email VARCHAR(254) NULL,
    telephone VARCHAR(40) NULL,
    message TEXT NULL,
    statut ENUM('nouvelle', 'contactee', 'acceptee', 'cloturee') NOT NULL DEFAULT 'nouvelle',
    INDEX suivi_demandes (statut, recue_le, id),
    CONSTRAINT demande_contact CHECK (email IS NOT NULL OR telephone IS NOT NULL)
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
