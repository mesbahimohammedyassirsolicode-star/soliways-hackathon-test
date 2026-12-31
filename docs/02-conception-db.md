# Task 2 — Conception DB (09:30–10:30)

## Principe

Quatre tables suffisent pour le MVP RestoFlash : qui commande
(`etudiants`), quoi manger (`plats`), quand retirer (`creneaux`), et le
lien entre les trois (`commandes`) avec son code de retrait et son statut.
Le **même SQL** est livré dans `src/schema.sql` et exécuté tel quel pour la
vérification (SQLite) ; pour PostgreSQL en production, seule la ligne
`INTEGER PRIMARY KEY` devient `INTEGER GENERATED ALWAYS AS IDENTITY
PRIMARY KEY`.

## Schéma (MCD décrit en texte)

```
ETUDIANT  (id, nom, prenom, email UNIQUE, filiere, cree_le)
PLAT      (id, nom, categorie, prix_centimes, allergenes, disponible)
CRENEAU   (id, date, heure_debut, heure_fin, capacite)
COMMANDE  (id, code_retrait UNIQUE, statut, cree_le,
           #etudiant_id, #plat_id, #creneau_id)
```

Relations :

- Un **ETUDIANT** passe **0..N COMMANDES** (1,N) ; une commande appartient
  à un seul étudiant (1,1). `commandes.etudiant_id → etudiants.id`
- Un **PLAT** est commandé dans **0..N COMMANDES** (1,N) ; une commande
  concerne un seul plat dans le MVP (1,1) — 1 repas par commande.
  `commandes.plat_id → plats.id`
- Un **CRENEAU** (15 minutes, capacité 40 couverts en démo) reçoit
  **0..N COMMANDES** (1,N) ; une commande est rattachée à un seul créneau.
  `commandes.creneau_id → creneaux.id`

Règles portées par le schéma, pas seulement par l'interface :

- `code_retrait` **unique** : format `RF-####` généré à la commande
  (ex. `RF-1042`), impossible d'en avoir deux identiques.
- `statut` restreint par `CHECK` à
  `en_preparation | prete | retiree | annulee` — aucune valeur libre.
- Annulation = passage au statut `annulee`, **jamais de suppression** :
  l'historique reste pour les statistiques du comptoir, et la place du
  créneau est libérée car les places restantes ne comptent que les
  statuts actifs (`en_preparation`, `prete`).
- `capacite > 0` et `prix_centimes >= 0` garantis par `CHECK`.
- Supprimer un étudiant, un plat ou un créneau ayant des commandes est
  **bloqué** (`ON DELETE RESTRICT`) : on ne perd jamais une commande.

## Tables

| Table | Champs principaux | Clés / contraintes | Relations |
|---|---|---|---|
| `etudiants` | id, nom, prenom, email, filiere, cree_le | PK `id` ; `email` UNIQUE NOT NULL | 1 étudiant → N commandes |
| `plats` | id, nom, categorie (`entree`/`plat`/`dessert`), prix_centimes, allergenes, disponible | PK `id` ; CHECK prix >= 0 ; CHECK categorie | 1 plat → N commandes |
| `creneaux` | id, date, heure_debut, heure_fin, capacite | PK `id` ; CHECK capacite > 0 ; UNIQUE (date, heure_debut) | 1 créneau → N commandes |
| `commandes` | id, code_retrait, statut, cree_le, etudiant_id, plat_id, creneau_id | PK `id` ; `code_retrait` UNIQUE ; CHECK statut ; 3 FK `ON DELETE RESTRICT` | N commandes → 1 étudiant, 1 plat, 1 créneau |

Index : `commandes(creneau_id, statut)` pour le calcul des places
restantes et la vue comptoir ; `commandes(etudiant_id)` pour « mes
commandes ».

## SQL exécutable (DDL + données seed + requêtes)

Le bloc ci-dessous est **le contenu exact de `src/schema.sql`**, exécuté
et vérifié le jour J avec Python/SQLite (`sqlite3` standard, aucune
dépendance). Les données seed correspondent à la démo : 3 étudiants des
personas, les 9 plats de `src/app.js`, les 5 créneaux de 11:30 à 12:45
(capacité 40) et 8 commandes d'exemple couvrant les 4 statuts. Dans la
démo JS, les compteurs initiaux par créneau (ex. 37/40 au créneau
12:00–12:15) représentent les réservations déjà prises au comptoir ; en
production, chacune de ces réservations serait une ligne de `commandes`.

```sql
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
```

## Requêtes clés (celles que fait la démo)

Places restantes par créneau — c'est le chiffre affiché sous chaque
créneau dans `src/app.js` :

```sql
SELECT c.heure_debut, c.heure_fin, c.capacite,
       c.capacite - COUNT(cm.id) AS places_restantes
FROM creneaux c
LEFT JOIN commandes cm
  ON cm.creneau_id = c.id
 AND cm.statut IN ('en_preparation', 'prete')
GROUP BY c.id
ORDER BY c.heure_debut;
```

Vue comptoir de Nadia : nombre de couverts à préparer par plat et par
créneau (la commande `RF-1007` annulée n'apparaît pas, sa place est
libérée) :

```sql
SELECT c.heure_debut, p.nom AS plat, COUNT(*) AS couverts
FROM commandes cm
JOIN creneaux c ON c.id = cm.creneau_id
JOIN plats p ON p.id = cm.plat_id
WHERE cm.statut IN ('en_preparation', 'prete')
GROUP BY c.heure_debut, p.nom
ORDER BY c.heure_debut, p.nom;
```

« Mes commandes » de Sara, dans l'ordre chronologique :

```sql
SELECT cm.code_retrait, p.nom AS plat, c.heure_debut, cm.statut
FROM commandes cm
JOIN plats p ON p.id = cm.plat_id
JOIN creneaux c ON c.id = cm.creneau_id
WHERE cm.etudiant_id = 1
ORDER BY c.date, c.heure_debut;
```

## Vérification exécutée le jour J

Commande exacte qui crée `src/schema.sql` depuis ce document et prouve
que le SQL tourne (sortie attendue entre crochets) :

```bash
python -c "import sqlite3; sql=open('src/schema.sql',encoding='utf-8').read(); con=sqlite3.connect(':memory:'); con.executescript(sql); print(con.execute('SELECT COUNT(*) FROM commandes').fetchone(), con.execute('SELECT COUNT(*) FROM plats').fetchone(), con.execute('SELECT COUNT(*) FROM creneaux').fetchone())"
# affiche : (8,) (9,) (5,)
```

Résultat de la requête « places restantes » sur le seed : créneau
12:00–12:15 → 40 − 2 commandes actives = **38 places restantes** dans le
seed SQL (les 37 réservations de comptoir de la démo JS sont un compteur
initial, pas des lignes — voir la note sous le DDL).

## Choix techniques

- **Prix en centimes entiers** (`prix_centimes`) : jamais de flottant pour
  l'argent ; 2800 = 28,00 DH pour le poulet rôti.
- **Statuts plutôt que booléens** : `annulee` conserve l'historique et
  libère la place par le calcul des places restantes, sans suppression.
- **Le code de retrait est la clé métier** vue par l'étudiant (`RF-1042`) :
  court, prononçable au comptoir, unique en base.
- **Aucune table de paiement** dans le MVP (hors périmètre, cf.
  `docs/01-idee.md`) : le prix est informatif, l'encaissement reste au
  comptoir.
