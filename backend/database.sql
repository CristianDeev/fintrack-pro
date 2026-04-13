-- ============================================================
--  FinTrack Pro — Esquema de base de datos para XAMPP/MySQL
--  Importar en phpMyAdmin o ejecutar en la terminal MySQL
-- ============================================================

CREATE DATABASE IF NOT EXISTS fintrack_pro
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE fintrack_pro;

-- ── Usuarios ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100)        NOT NULL,
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255)        NOT NULL,
    created_at    DATETIME            NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME            NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Datos financieros por usuario (JSON) ─────────────────────
-- Guardamos tarjetas y transacciones como JSON para máxima
-- flexibilidad sin migraciones constantes.
CREATE TABLE IF NOT EXISTS user_data (
    id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id           INT UNSIGNED NOT NULL UNIQUE,
    cards_json        LONGTEXT     NOT NULL DEFAULT '[]',
    transactions_json LONGTEXT     NOT NULL DEFAULT '[]',
    updated_at        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Usuario de prueba (contraseña: test123) ───────────────────
-- Descomenta para crear un usuario demo:
-- INSERT INTO users (name, email, password_hash) VALUES
-- ('Demo User', 'demo@fintrack.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
