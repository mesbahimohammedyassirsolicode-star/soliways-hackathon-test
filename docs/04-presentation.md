# Task 4 — Présentation (12:00–12:30) — 7 slides, 5 minutes

Format : 7 slides, une idée par slide, chiffres de la démo uniquement
(données seed de `src/app.js` et `src/schema.sql`, vérifiables dans le repo).
Chaque slide indique l'écran à montrer ou le geste oral associé.
Export PDF (7 pages, une slide par page) : `04-presentation.pdf` dans ce
dossier, généré depuis ce fichier le jour J.

## Slide 1 — Le problème

**Titre parlé : « 12:02, 58 minutes de pause, 20 minutes de file. »**

- La pause déjeuner des étudiants dure typiquement **60 minutes**
  (12:00–13:00 entre deux séances).
- Au restaurant universitaire, le menu n'est visible qu'au comptoir, au
  bout de la file : on choisit son plat **après** 20 minutes d'attente, et
  le plat voulu peut être épuisé à ce moment-là.
- Côté cuisine, la préparation se fait à l'aveugle : impossible de savoir
  combien de couverts de chaque plat seront demandés à 12:15.

Phrase d'accroche : « Qui a déjà renoncé à manger parce que la file de
12:00 dépassait sa pause ? »

## Slide 2 — La solution

**RestoFlash : choisis ton plat et ton créneau, retire ton repas sans file.**

1. Menu du jour avec prix et allergènes (**9 plats**, 3 entrées, 3 plats,
   3 desserts — écran 1).
2. Choix d'un créneau de retrait de **15 minutes** parmi 5 (11:30 →
   12:45), places restantes affichées en direct (écran 2).
3. Commande confirmée par un code `RF-####`, statut suivi en temps réel
   (écran 3), préparation dosée par plat et par créneau côté comptoir
   (écran 4).

## Slide 3 — La démo (script chronométré, < 2 minutes, hors ligne)

Montrer `src/index.html` en plein écran, dans l'ordre :

| Temps | Geste | Ce que le jury voit |
|---|---|---|
| 0:00 | Ouvrir la page, écran 1 | Les 9 plats, prix et allergènes |
| 0:20 | Choisir « Poulet rôti, frites » (28,00 DH) | Récap mis à jour, 1 plat sélectionné |
| 0:40 | Choisir le créneau 12:00–12:15 puis Commander | « Plus que 3 places » → code `RF-####` affiché |
| 1:00 | Scroller à la vue comptoir | +1 poulet rôti dans le détail 12:00–12:15 |
| 1:20 | Cliquer « Marquer prête » puis revenir à Mes commandes | Le statut passe à « Prête » sans rechargement |
| 1:40 | Annuler une commande « En préparation » | La place du créneau est libérée (+1) |

Plan B si le navigateur plante : relancer avec
`python -m http.server 8000` dans `src/`, ou ouvrir le fichier directement —
aucun réseau requis dans les deux cas.

## Slide 4 — La technique

- **Démo** : HTML5 + CSS3 + JavaScript vanilla, **0 dépendance, 0 API
  externe, 0 build** — un fichier `index.html` + `style.css` + `app.js`.
- **État local** : commandes conservées dans `localStorage` ; bouton
  « Réinitialiser la démo » pour repartir des données seed devant le jury.
- **Base de données conçue et vérifiée** : 4 tables (`etudiants`, `plats`,
  `creneaux`, `commandes`), clés étrangères, unicité du code de retrait,
  statuts contraints — SQL complet dans `docs/02-conception-db.md` et
  `src/schema.sql`, exécuté le jour J : **8 commandes, 9 plats, 5
  créneaux** créés sans erreur, doublon de code et statut invalide rejetés.
- **Cible production** : même schéma sur PostgreSQL, prix en centimes
  entiers, historique conservé (annulation = statut, jamais suppression).

## Slide 5 — L'impact (mesurable, pas promis)

Ce que la démo prouve déjà, avec ses propres chiffres :

- **Temps gagné côté étudiant** : dans le scénario de démo, la commande
  passée à 11:52 pour le créneau 12:00 est retirée au comptoir retrait —
  la file de comptoir (~20 minutes dans le scénario de la slide 1) est
  entièrement évitée.
- **Préparation juste côté cuisine** : le comptoir voit, par créneau, le
  nombre exact de couverts par plat (ex. 12:00–12:15 : exactement les
  commandes `en_preparation`/`prete` de la requête SQL de la Task 2) —
  moins de ruptures du plat choisi, moins de surplus en fin de service.
- **Information avant la file** : allergènes et places restantes visibles
  avant de se déplacer ; un créneau complet (40/40) est connu à l'avance,
  pas à la caisse.

Indicateurs à mesurer pendant un pilote d'une semaine (à ne pas confondre
avec des résultats actuels) : temps moyen commande → retrait, taux de
rupture du plat choisi, nombre de couverts jetés en fin de service.

## Slide 6 — L'équipe

**Équipe « Les 12h05 »** — 4 membres, une responsabilité chacun :

- **Yasmine El Fassi** — cheffe d'équipe : idée, personas, présentation.
- **Omar Benali** — développement : `src/` (menu, créneaux, commandes,
  vue comptoir) et démo hors ligne.
- **Salma Idrissi** — UX : mockup des 4 écrans et script de démo chronométré.
- **Adam Rahmani** — données : conception DB, SQL seed et vérification
  d'exécution (SQLite), scénarios de test.

## Slide 7 — La demande

Nous ne demandons pas de budget : nous demandons **un pilote réel**.

1. L'accès à **1 restaurant universitaire** pendant **1 semaine de service**
   (midi uniquement) pour brancher le vrai menu et les vrais prix.
2. **1 agent de comptoir référent** pour valider les statuts
   (« en préparation » → « prête » → « retirée ») sur son poste.
3. Le droit de mesurer, cette semaine-là, les 3 indicateurs de la slide 5
   (temps de retrait, ruptures, surplus) et de publier les chiffres —
   bons ou mauvais — dans le repo.

Si le pilote tient ses 3 indicateurs, l'étape suivante est le branchement
sur PostgreSQL (schéma déjà livré) et l'ouverture à un 2e restaurant.
**RestoFlash — mange à l'heure que tu as choisie.**
