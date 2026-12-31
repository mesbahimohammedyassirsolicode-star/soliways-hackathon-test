# Task 3 — Mockup (10:30–12:00)

## Lien Figma (si utilisé)

Maquette réalisée en HTML/CSS directement (voir `src/`) pour gagner du
temps : les écrans décrits ci-dessous correspondent à la démo livrée en
Task 5.

## Écrans

- [x] Écran 1 — Accueil / liste des événements
- [x] Écran 2 — Fiche événement
- [x] Écran 3 — Mes inscriptions
- [x] Écran 4 — Créer un événement (organisateur)

### Écran 1 — Accueil

- En-tête : logo CampusLink, barre de recherche, bouton « Mes inscriptions ».
- Rangée de filtres par catégorie : Tous, Ateliers, Conférences,
  Hackathons, Clubs, Sport (pastilles colorées, une couleur par catégorie,
  reprise du champ `couleur` de la table categories).
- Grille de cartes événements : image, badge catégorie, titre, date et
  heure, lieu, places restantes (« Plus que 5 places » en orange quand
  il reste moins de 10 places, « Complet » en rouge à 0).
- État vide : « Aucun événement cette semaine » avec illustration.

### Écran 2 — Fiche événement

- Grande image, titre, catégorie, organisateur.
- Bloc infos : date, horaire, lieu, places restantes.
- Description complète du programme.
- Bouton principal « Je m'inscris » (devient « Inscrit ✓ — Annuler »
  après inscription, désactivé si complet avec option liste d'attente).

### Écran 3 — Mes inscriptions

- Liste chronologique des événements auxquels l'étudiant est inscrit,
  avec bouton d'annulation.
- Section « Événements passés » en bas, grisée.

### Écran 4 — Créer un événement (organisateur)

- Formulaire : titre, catégorie, description, lieu, date/heure de début
  et de fin, nombre de places, image.
- Aperçu en direct de la carte telle qu'elle apparaîtra sur l'accueil.
- Après publication : tableau des inscrits avec export CSV.

## Parcours utilisateur principal

1. L'étudiante ouvre CampusLink entre deux cours.
2. Elle filtre sur « Ateliers » et voit l'atelier Git de jeudi 14h,
   salle B12, plus que 8 places.
3. Elle ouvre la fiche, lit le programme, clique « Je m'inscris ».
4. Confirmation immédiate, l'événement apparaît dans « Mes inscriptions ».
5. La veille au soir, elle reçoit un rappel avec le lieu et l'horaire.
6. Le jour J, elle arrive à l'heure, l'organisateur coche sa présence
   depuis sa liste d'inscrits.

## Choix de design

- Mobile d'abord : la majorité des étudiants consulteront entre les cours.
- Une couleur par catégorie, cohérente entre filtres, badges et cartes.
- Le compteur de places restantes crée une urgence honnête qui pousse à
  s'inscrire tôt, ce qui aide les organisateurs à prévoir la salle.
