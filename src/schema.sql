PRAGMA foreign_keys = ON;
BEGIN;

CREATE TABLE etudiants (
    id         INTEGER PRIMARY KEY,
    nom        TEXT NOT NULL,
    prenom     TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    filiere    TEXT NOT NULL DEFAULT '',
    cree_le    TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE plats (
    id             INTEGER PRIMARY KEY,
    nom            TEXT NOT NULL,
    categorie      TEXT NOT NULL CHECK (categorie IN ('entree', 'plat', 'dessert')),
    prix_centimes  INTEGER NOT NULL CHECK (prix_centimes >= 0),
    allergenes     TEXT NOT NULL DEFAULT '',
    disponible     INTEGER NOT NULL DEFAULT 1 CHECK (disponible IN (0, 1))
);

CREATE TABLE creneaux (
    id           INTEGER PRIMARY KEY,
    date         TEXT NOT NULL,
    heure_debut  TEXT NOT NULL,
    heure_fin    TEXT NOT NULL,
    capacite     INTEGER NOT NULL CHECK (capacite > 0),
    UNIQUE (date, heure_debut)
);

CREATE TABLE commandes (
    id            INTEGER PRIMARY KEY,
    code_retrait  TEXT NOT NULL UNIQUE,
    statut        TEXT NOT NULL DEFAULT 'en_preparation'
                  CHECK (statut IN ('en_preparation', 'prete', 'retiree', 'annulee')),
    cree_le       TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    etudiant_id   INTEGER NOT NULL REFERENCES etudiants(id) ON DELETE RESTRICT,
    plat_id       INTEGER NOT NULL REFERENCES plats(id) ON DELETE RESTRICT,
    creneau_id    INTEGER NOT NULL REFERENCES creneaux(id) ON DELETE RESTRICT
);

CREATE INDEX idx_commandes_creneau_statut ON commandes(creneau_id, statut);
CREATE INDEX idx_commandes_etudiant ON commandes(etudiant_id);

-- Seed : les 3 personas de docs/01-idee.md
INSERT INTO etudiants (id, nom, prenom, email, filiere) VALUES
  (1, 'Bennani', 'Sara',  'sara.bennani@etu.example',  '2e annee'),
  (2, 'Amrani',  'Karim', 'karim.amrani@etu.example', '4e annee - stage'),
  (3, 'Idrissi', 'Nadia', 'nadia.idrissi@resto.example', 'Comptoir resto U');

-- Seed : les 9 plats de la demo (prix en centimes de dirham)
INSERT INTO plats (id, nom, categorie, prix_centimes, allergenes) VALUES
  (1, 'Salade marocaine',        'entree',  800, ''),
  (2, 'Harira',                  'entree',  700, 'celeri'),
  (3, 'Bricks au thon',          'entree', 1000, 'gluten, oeuf, poisson'),
  (4, 'Poulet roti, frites',     'plat',   2800, ''),
  (5, 'Tajine kefta aux oeufs',  'plat',   2600, 'oeuf'),
  (6, 'Pates sauce tomate',      'plat',   2200, 'gluten'),
  (7, 'Flan maison',             'dessert', 600, 'lait, oeuf'),
  (8, 'Salade de fruits',        'dessert', 800, ''),
  (9, 'Yaourt nature',           'dessert', 500, 'lait');

-- Seed : les 5 creneaux de la demo, capacite 40 chacun
INSERT INTO creneaux (id, date, heure_debut, heure_fin, capacite) VALUES
  (1, '2026-10-07', '11:30', '11:45', 40),
  (2, '2026-10-07', '11:45', '12:00', 40),
  (3, '2026-10-07', '12:00', '12:15', 40),
  (4, '2026-10-07', '12:15', '12:30', 40),
  (5, '2026-10-07', '12:30', '12:45', 40);

-- Seed : 8 commandes couvrant les 4 statuts
INSERT INTO commandes (id, code_retrait, statut, etudiant_id, plat_id, creneau_id) VALUES
  (1, 'RF-1001', 'retiree',        1, 4, 1),
  (2, 'RF-1002', 'retiree',        2, 6, 1),
  (3, 'RF-1003', 'prete',          1, 5, 2),
  (4, 'RF-1004', 'en_preparation', 2, 4, 3),
  (5, 'RF-1005', 'en_preparation', 1, 6, 3),
  (6, 'RF-1006', 'en_preparation', 2, 4, 4),
  (7, 'RF-1007', 'annulee',        1, 7, 4),
  (8, 'RF-1008', 'prete',          2, 8, 5);

COMMIT;
