# Task 5 — Code src (13:30–16:30) : RestoFlash

Application de démonstration **100 % hors ligne** : menu du jour du
restaurant universitaire, choix d'un créneau de retrait (15 minutes,
places restantes en direct), commande avec code `RF-####`, suivi de
statut, et vue comptoir pour doser la préparation par plat et par créneau.

## Stack

- HTML5 / CSS3 / JavaScript vanilla — aucune dépendance, aucun build,
  aucune API externe, aucune police distante.
- Données seed dans `app.js` : 9 plats, 5 créneaux (capacité 40),
  8 commandes `RF-1001`…`RF-1008` couvrant les 4 statuts — alignées sur
  `schema.sql` (9 plats, 5 créneaux, 8 commandes).
- État persistant dans `localStorage` (`restoflash-commandes-v1`) ;
  bouton « Réinitialiser la démo » pour repartir du seed devant le jury.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Les 4 écrans : menu, créneaux + récap, mes commandes, comptoir |
| `style.css` | Mise en page responsive, cartes plats, badges de statut |
| `app.js` | Données seed, calcul des places restantes, commande, statuts |
| `schema.sql` | SQL exécutable de la conception DB (voir `docs/02-conception-db.md`) |

## Lancement (offline)

```bash
cd src
python -m http.server 8000
# ouvrir http://localhost:8000
```

Ou ouvrir `index.html` directement dans un navigateur.

## Vérification du SQL livré

```bash
python -c "import sqlite3; con=sqlite3.connect(':memory:'); con.executescript(open('src/schema.sql',encoding='utf-8').read()); print(con.execute('SELECT COUNT(*) FROM commandes').fetchone())"
# affiche (8,)
```

## Fonctionnalités livrées (les 7 du MVP, `docs/01-idee.md`)

- [x] Menu du jour : 9 plats en 3 catégories, prix en DH, allergènes affichés.
- [x] Choix du plat : un seul à la fois, récapitulatif avec prix total.
- [x] Choix du créneau : 5 créneaux de 15 min, places restantes recalculées
  à chaque commande/annulation ; créneau complet désactivé (au chargement,
  12:00–12:15 affiche « plus que 3 places » : 37/40 réservées).
- [x] Commande avec code unique `RF-####` et confirmation immédiate.
- [x] Suivi : statuts En préparation → Prête → Retirée, annulation d'une
  commande « En préparation » qui libère la place du créneau.
- [x] Vue comptoir : commandes actives par créneau, détail « À préparer »
  par plat, boutons « Marquer prête » / « Marquer retirée ».
- [x] Données seed intégrées, fonctionnement complet hors ligne.

## Script de démo (< 2 minutes)

Voir le tableau chronométré dans `docs/04-presentation.md` (slide 3) et le
parcours dans `docs/03-mockup/README.md`.
