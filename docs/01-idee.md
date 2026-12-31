# Task 1 — Idée (08:00–09:30)

## Thématique

« Un outil numérique qui améliore la vie des étudiants sur le campus » —
volet **restauration universitaire : le repas de midi au restaurant
universitaire (resto U)**.

## Le problème (un seul, étroit)

Au resto U, l'étudiant découvre le menu **au comptoir**, fait la queue pour
choisir et payer, puis découvre parfois que le plat voulu est épuisé. Le
problème n'est ni la nourriture ni le prix : c'est **l'absence d'information
avant la file** (menu, allergènes, places par créneau de retrait) et
**l'absence de visibilité côté cuisine** (combien de couverts de chaque
plat, pour quel créneau).

Scénario illustratif, construit sur une pause déjeuner d'**1 h entre
12:00 et 13:00** (scénario de démonstration, pas une mesure réelle) :

1. 12:02 — l'étudiante sort de cours, il lui reste 58 minutes de pause.
2. 12:09 — elle arrive au restaurant : la file avance lentement, le menu
   du jour n'est visible qu'au tableau près du comptoir.
3. 12:24 — son tour arrive : le plat principal affiché le matin est
   épuisé, elle choisit « ce qu'il reste » au lieu de ce qu'elle voulait.
4. 12:31 — elle s'assoit enfin, il lui reste 29 minutes pour manger et
   rejoindre le cours de 13:00.

En démonstration, ce manque d'information sera visible dans les données
seed prévues en Task 5 : au créneau **12:00–12:15, 37 places sur 40 sont
déjà réservées**. Sans réservation préalable, l'étudiant qui arrive à
12:05 ne peut pas le savoir avant d'entrer.

### Alternatives écartées

| Piste étroite | Pourquoi elle est écartée pour aujourd'hui |
|---|---|
| Transport campus (bus en temps réel) | Dépend d'une API/horaires externes : risque direct pour une démo annoncée hors ligne. |
| Places libres à la bibliothèque | Utile, mais le créneau repas concentre file + choix + rupture en 15 minutes : douleur plus aiguë et plus démontrable en 2 minutes. |
| Stages / offres de stage | Démarche longue et multi-acteurs (étudiant, entreprise, administration) : pas de boucle complète démontrable en une journée. |

## Utilisateurs cibles (3 personas)

> Personas **illustratifs** : des archétypes des 3 rôles du parcours, pas
> des personnes réelles interrogées. Aucun utilisateur ni partenaire
> n'est revendiqué.

### Persona 1 — Sara, 19 ans, 2e année (utilisatrice principale)

Cours de 10:00 à 12:00 puis de 13:00 à 15:00, pause déjeuner de
60 minutes. Elle mange au resto U 4 jours sur 5 parce que c'est l'option
la moins chère près du campus. Irritant n°1 : perdre le début de sa pause
dans la file et arriver en retard au cours de 13:00. Elle veut savoir
avant de partir de son cours ce qu'elle mangera et à quel créneau elle
sera servie.

### Persona 2 — Karim, 21 ans, 4e année, en stage de fin d'études

Il quitte l'université à 12:30 pour un stage en ville et revient à 14:30.
Pour lui, le repas doit être **prévisible à la minute** : il commande
avant de partir, choisit le créneau 12:15–12:30, et récupère son plat au
comptoir retrait sans nouvelle file. Il est allergique aux arachides :
il a besoin de voir les allergènes **avant** de commander, pas au moment
de payer.

### Persona 3 — Nadia, responsable du comptoir du restaurant universitaire

À 11:30, elle doit décider combien de couverts préparer par plat.
Aujourd'hui elle prépare « à l'aveugle » : trop de plats un jour, rupture
le lendemain. Elle veut, pour chaque créneau, le **nombre exact de
commandes par plat** (dans la démo livrée : détail par plat des commandes
application, ex. créneau 12:00–12:15 au chargement : 1 × poulet rôti,
frites — `RF-1004`, et 1 × pâtes sauce tomate — `RF-1005`) pour doser la
préparation et réduire à la fois les ruptures et le gaspillage.

## Solution (une phrase)

**RestoFlash : l'étudiant choisit son plat du jour et un créneau de
retrait depuis son téléphone, et récupère son repas au comptoir retrait
à l'heure choisie, sans passer par la file.**

Parcours en 4 gestes : voir le menu et les allergènes → choisir un plat →
choisir un créneau avec places restantes affichées → recevoir un code de
retrait (ex. `RF-1042`) à présenter au comptoir.

## Fonctionnalités MVP (7, chacune démontrable en moins de 2 minutes)

- [x] **Menu du jour avec allergènes** (démo ≤ 20 s) : 9 plats en
  3 catégories (3 entrées, 3 plats, 3 desserts), prix en dirhams et
  allergènes affichés sur chaque plat — ex. poulet rôti, frites 28 DH
  (aucun allergène), pâtes sauce tomate 22 DH (gluten), tajine kefta aux
  œufs 26 DH (œuf), flan maison 6 DH (lait, œuf).
- [x] **Choix du plat** (démo ≤ 15 s) : sélection d'un plat dans le menu,
  prix total affiché avant la commande.
- [x] **Choix du créneau de retrait** (démo ≤ 20 s) : 5 créneaux de
  15 minutes de 11:30 à 12:45, capacité de 40 couverts par créneau, places
  restantes affichées (seed livré dans `src/app.js` : 8, 22, 3, 31, 19
  restantes) ; un créneau complet est désactivé.
- [x] **Commande avec code de retrait** (démo ≤ 15 s) : la commande
  génère un code unique au format `RF-####` et passe au statut
  « En préparation ».
- [x] **Suivi et annulation côté étudiant** (démo ≤ 20 s) : l'étudiant
  voit ses commandes et leur statut (En préparation → Prête → Retirée) ;
  annulation possible tant que la commande est « En préparation », ce qui
  libère la place du créneau.
- [x] **Vue comptoir (agent)** (démo ≤ 20 s) : pour chaque créneau, le
  nombre de commandes application par plat, avec boutons « Marquer prête »
  puis « Marquer retirée » pour faire avancer le statut.
- [x] **Données de démonstration hors ligne** (démo ≤ 10 s) : 9 plats,
  5 créneaux, 8 commandes seed `RF-1001`…`RF-1008` (4 statuts) et
  117 places comptées réservées par créneau (32 + 18 + 37 + 9 + 21 :
  réservations comptoir hors application + commandes application actives)
  et bouton « Réinitialiser la démo » pour repartir du seed devant le
  jury, sans API externe.

Critère de réussite de la démo (≤ 2 min) : (1) choisir un plat et un
créneau non complet, (2) commander et obtenir un code `RF-####`,
(3) voir la place du créneau diminuer de 1 et le compteur « par plat » du
comptoir augmenter, (4) passer la commande à « Prête » côté agent et la
voir passer à « Prête » côté étudiant.

## Hors périmètre (explicite)

- **Paiement en ligne** : la démo affiche le prix mais ne débite rien ;
  le paiement reste au comptoir le jour du hackathon.
- **Application mobile native** : page web responsive uniquement.
- **Réservation de table assise** : RestoFlash prépare un repas à retirer
  au comptoir retrait ; la place assise reste libre, comme aujourd'hui.
- **Livraison** hors du restaurant (domicile, salles de cours) : non.
- **Commande de groupe** : non, 1 repas par commande dans le MVP.
- **Notation des plats et avis** : non.
- **Gestion du stock d'ingrédients en temps réel** : la cuisine continue
  de gérer ses stocks comme aujourd'hui ; RestoFlash ne pilote que les
  commandes par créneau.
- **Plusieurs restaurants / plusieurs jours de menu** : un seul
  restaurant, le menu du jour uniquement.

## Stack technique (choix pour le jour J)

- **Front démo** : HTML5 + CSS3 + JavaScript vanilla dans `src/`, zéro
  dépendance, zéro build, zéro API externe, aucun CDN ni police distante
  — la démo tourne hors ligne depuis `src/index.html` ou
  `python -m http.server`.
- **État de la démo** : commandes de l'étudiant conservées dans
  `localStorage` du navigateur ; bouton « Réinitialiser la démo » pour
  repartir des données seed devant le jury.
- **Base de données (conception, Task 2)** : PostgreSQL en cible ; le SQL
  livré dans `docs/02-conception-db.md` sera écrit en SQL standard
  exécutable tel quel sur SQLite pour la vérification le jour J (mêmes
  tables, clés et contraintes ; seul le type `SERIAL` devient
  `INTEGER PRIMARY KEY`).

## Risques et hypothèses

- **Adoption par le resto U** : RestoFlash suppose qu'un comptoir retrait
  par créneau est acceptable pour le service ; c'est le point à valider
  avec un responsable réel après le hackathon — aucun accord n'est
  revendiqué aujourd'hui.
- **Capacité par créneau** : 40 couverts / 15 minutes est une valeur de
  démonstration, à calibrer avec la cuisine réelle (effectif, cadence).
- **Détail comptoir limité aux commandes application** : dans la démo, les
  réservations « comptoir hors application » (ex. 35 sur le créneau
  12:00–12:15) sont comptées globalement dans les places restantes, pas
  détaillées par plat ; seul le détail par plat des commandes passées via
  RestoFlash est exact. En pilote, toutes les commandes passeraient par
  l'application.

## Checklist « Valider » — Task 1

- [x] Thématique campus et un seul problème étroit (repas de midi au resto U)
- [x] 3 personas (étudiante, étudiant en stage, responsable comptoir)
- [x] Solution en une phrase
- [x] 7 fonctionnalités MVP tickées, chacune démontrable en ≤ 2 minutes
- [x] Liste hors périmètre explicite (8 points)
- [x] Stack hors ligne sans dépendance externe pour le jour de la démo
