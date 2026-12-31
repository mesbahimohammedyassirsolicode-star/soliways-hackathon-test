# Task 1 — Idée (08:00–09:30)

## Thématique

« Un outil numérique qui améliore la vie des étudiants sur le campus » —
volet **restauration universitaire** : le repas de midi.

## Le problème (un seul, étroit)

Au restaurant universitaire, le déjeuner suit toujours le même parcours :
l'étudiant arrive entre deux cours, découvre le menu **au comptoir**, fait
la queue pour choisir et payer, puis découvre parfois que le plat choisi
est épuisé. Avec une pause typique de **12:00 à 13:00 (60 minutes)** entre
deux séances, une file de comptoir de **20 minutes** ne laisse presque plus
le temps de manger — et le choix du plat se fait sous pression, devant tout
le monde.

Exemple concret, midi de semaine type :

1. 12:02 — l'étudiante sort de cours, il lui reste 58 minutes de pause.
2. 12:09 — elle arrive au restaurant : la file avance lentement, le menu
   du jour n'est visible qu'au tableau près du comptoir.
3. 12:24 — son tour arrive : le plat principal affiché ce matin est
   épuisé, elle choisit « ce qu'il reste » au lieu de ce qu'elle voulait.
4. 12:31 — elle s'assoit enfin, il lui reste 29 minutes pour manger et
   rejoindre le cours de 13:00.

Le problème n'est pas la nourriture, ni le prix : c'est **l'absence
d'information avant la file** (menu, places par créneau) et **l'absence de
préparation côté cuisine** (combien de couverts de chaque plat, pour quel
créneau). Résultat mesurable en démo : au créneau 12:00–12:15, **37 places
sur 40 sont déjà réservées** dans nos données de démonstration
(`src/app.js`) — sans réservation préalable, l'étudiant de 12:05 ne peut
pas le savoir avant d'entrer.

## Utilisateurs cibles (3 personas)

### Persona 1 — Sara, 19 ans, 2e année (utilisatrice principale)

Cours de 10:00 à 12:00 puis de 13:00 à 15:00. Sa pause déjeuner dure
60 minutes. Elle mange au restaurant universitaire 4 jours sur 5 parce que
c'est l'option la moins chère près du campus. Son irritant n°1 : perdre
20 minutes dans la file et arriver en retard au cours de 13:00. Elle veut
savoir à 11:50 ce qu'elle mangera et à quelle heure elle sera servie,
depuis son téléphone, entre deux cours.

### Persona 2 — Karim, 21 ans, 4e année, en stage de fin d'études

Il quitte l'université à 12:30 pour un stage en ville et revient à 14:30.
Pour lui, le repas doit être **prévisible à la minute** : il commande
avant de partir, choisit le créneau 12:15–12:30, et sait que son plat
l'attend au comptoir retrait sans nouvelle file. Il est allergique aux
arachides : il a besoin de voir les allergènes **avant** de commander, pas
au moment de payer.

### Persona 3 — Nadia, responsable du comptoir du restaurant universitaire

À 11:30, elle doit décider combien de couverts préparer par plat. Aujourd'hui
elle prépare « à l'aveugle » : trop de plats le lundi pluvieux, rupture
d'un plat le mercredi. Elle veut, pour chaque créneau, le **nombre exact de
commandes par plat** (ex. créneau 12:00–12:15 : 14 poulet rôti, 11 pâtes,
12 tajine) pour doser la préparation et réduire à la fois les ruptures et
le gaspillage.

## Solution (une phrase)

**RestoFlash : l'étudiant choisit son plat du jour et un créneau de retrait
depuis son téléphone, et récupère son repas au comptoir retrait à l'heure
choisie — sans passer par la file.**

Parcours en 4 gestes : voir le menu et les allergènes → choisir un plat →
choisir un créneau avec places restantes affichées → recevoir un code de
retrait (ex. `RF-1042`) à présenter au comptoir.

## Fonctionnalités MVP (7, toutes démontrables en moins de 2 minutes)

- [x] **Menu du jour** : 9 plats répartis en 3 catégories (entrées, plats,
  desserts) avec prix en dirhams et allergènes affichés sur chaque plat.
- [x] **Choix du plat** : sélection d'un plat dans le menu, prix total
  affiché avant la commande.
- [x] **Choix du créneau de retrait** : 5 créneaux de 15 minutes de 11:30
  à 12:45, chacun avec sa capacité (40 couverts/créneau en démo) et ses
  places restantes ; un créneau complet est désactivé.
- [x] **Commande avec code de retrait** : la commande génère un code unique
  au format `RF-####` et passe au statut « En préparation ».
- [x] **Suivi de commande** : l'étudiant voit ses commandes et leur statut
  en temps réel (En préparation → Prête → Retirée) ; annulation possible
  tant que la commande est « En préparation », ce qui libère la place du
  créneau.
- [x] **Vue comptoir (agent)** : pour chaque créneau, le nombre de commandes
  par plat, avec boutons « Marquer prête » puis « Marquer retirée » pour
  faire avancer le statut.
- [x] **Données de démonstration intégrées** : 9 plats, 5 créneaux et
  réservations déjà placées (ex. 37/40 au créneau 12:00–12:15), tout
  fonctionne **hors ligne**, sans API externe, dans `src/`.

## Hors périmètre (explicite)

- **Paiement en ligne** : la démo affiche le prix mais ne débite rien ;
  le paiement reste au comptoir le jour du hackathon.
- **Application mobile native** : page web responsive uniquement.
- **Réservation de table assise** : RestoFlash prépare un repas à emporter
  au comptoir retrait ; la place assise reste libre, comme aujourd'hui.
- **Livraison** hors du restaurant (domicile, salles de cours) : non.
- **Commande de groupe** (plusieurs repas en une commande) : non, 1 repas
  par commande dans le MVP.
- **Notation des plats et avis** : non.
- **Gestion du stock ingrédients en temps réel** : la cuisine continue de
  gérer ses stocks comme aujourd'hui ; RestoFlash ne pilote que les
  commandes par créneau.
- **Plusieurs restaurants / plusieurs jours de menu** : un seul restaurant,
  le menu du jour uniquement.

## Stack technique (choix pour le jour J)

- **Front démo** : HTML5 + CSS3 + JavaScript vanilla, zéro dépendance,
  zéro build, zéro API externe — la démo tourne hors ligne depuis
  `src/index.html` ou `python -m http.server`.
- **État de la démo** : commandes de l'étudiant conservées dans
  `localStorage` du navigateur ; bouton « Réinitialiser la démo » pour
  repartir des données seed devant le jury.
- **Base de données (conception)** : PostgreSQL cible ; le SQL livré dans
  `docs/02-conception-db.md` est écrit en SQL standard exécutable tel quel
  sur SQLite pour la vérification le jour J (mêmes tables, clés et
  contraintes ; seul le type `SERIAL` devient `INTEGER PRIMARY KEY`).
- **Aucun service externe** le jour de la présentation : pas de CDN, pas de
  police distante, pas d'appel réseau.

## Critère de réussite de la démo

En **moins de 2 minutes**, devant le jury : (1) choisir un plat et un
créneau non complet, (2) commander et obtenir un code `RF-####`, (3) voir
la place du créneau diminuer de 1 et le compteur « par plat » du comptoir
augmenter, (4) passer la commande à « Prête » côté agent et la voir passer
à « Prête » côté étudiant. Si ces 4 gestes passent du premier coup, hors
ligne, le MVP est validé.
