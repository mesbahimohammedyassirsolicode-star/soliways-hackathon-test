# RestoFlash — Hackathon SOLIWAYS

## Le projet en une phrase

**RestoFlash permet à l'étudiant de commander son plat au restaurant
universitaire et de choisir un créneau de retrait de 15 minutes, pour
récupérer son repas au comptoir retrait sans passer par la file de midi.**

## Équipe « Les 12h05 »

| Membre | Rôle |
|---|---|
| Yasmine El Fassi | Cheffe d'équipe — idée, personas, présentation |
| Omar Benali | Développement — `src/` et démo hors ligne |
| Salma Idrissi | UX — mockup des 4 écrans, script de démo chronométré |
| Adam Rahmani | Données — conception DB, SQL seed, vérification d'exécution |

## Pourquoi ce projet ?

Un seul problème, étroit et quotidien : à midi, l'étudiant découvre le
menu au comptoir, après la file, et le plat voulu peut être épuisé. Avec
une pause de 12:00 à 13:00, ~20 minutes de file laissent à peine le temps
de manger. Côté cuisine, la préparation se fait à l'aveugle, sans savoir
combien de couverts de chaque plat seront demandés par créneau.
Détail complet et personas dans [`docs/01-idee.md`](docs/01-idee.md).

## Livrables

| Task | Horaire | Fichier | État |
|---|---|---|---|
| 1. Idée | 08:00–09:30 | `docs/01-idee.md` | [x] Validé |
| 2. Conception DB | 09:30–10:30 | `docs/02-conception-db.md` (+ `src/schema.sql`) | [x] Validé |
| 3. Mockup | 10:30–12:00 | `docs/03-mockup/README.md` | [x] Validé |
| 4. Présentation (7 slides) | 12:00–12:30 | `docs/04-presentation.md` (+ export `docs/04-presentation.pdf`) | [x] Validé |
| 5. Code | 13:30–16:30 | `src/` | [x] Validé |

## Démo

Démo **locale et hors ligne** (aucun lien externe, aucun API le jour J) :

```bash
cd src
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

Ou ouvrir `src/index.html` directement dans un navigateur. Au chargement :
9 plats avec prix et allergènes, 5 créneaux de 11:30 à 12:45 (capacité 40),
créneau 12:00–12:15 à « plus que 3 places », 8 commandes seed
`RF-1001`…`RF-1008`. Script de démo chronométré (< 2 minutes) :
`docs/04-presentation.md`, slide 3.

## Stack

- **Front démo** : HTML5 + CSS3 + JavaScript vanilla, zéro dépendance,
  état en `localStorage`, bouton « Réinitialiser la démo ».
- **Base de données** : schéma SQL exécutable dans `src/schema.sql`
  (4 tables, clés étrangères, unicité du code de retrait), vérifié sur
  SQLite ; cible production PostgreSQL. Voir `docs/02-conception-db.md`.
- **Périmètre** : 7 fonctionnalités MVP livrées, paiement en ligne et
  application mobile native explicitement hors périmètre
  (`docs/01-idee.md`).
