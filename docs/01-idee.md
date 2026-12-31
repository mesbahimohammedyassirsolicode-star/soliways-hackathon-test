# Task 1 — Idée (08:00–09:30)

## Problème

Dans notre école, chaque semaine il y a des ateliers, des conférences, des
rencontres de clubs et des compétitions. Mais l'information est dispersée :
une affiche dans un couloir, une story Instagram qui disparaît en 24 heures,
un message dans un groupe WhatsApp noyé sous les discussions, un e-mail que
personne n'ouvre.

Conséquences concrètes :

- Les étudiants découvrent souvent l'événement **après** qu'il a eu lieu.
- Les organisateurs ne connaissent pas le nombre réel de participants :
  ils préparent une salle de 30 places et 80 personnes arrivent, ou
  l'inverse.
- Il n'y a aucun rappel : même inscrit, l'étudiant oublie le jour J.
- Les clubs peinent à recruter parce que leurs activités sont invisibles
  en dehors de leur cercle.

## Utilisateurs cibles

1. **Les étudiants** (utilisateur principal) : ils veulent savoir en
   30 secondes ce qui se passe cette semaine sur le campus et réserver
   leur place sans créer de compte compliqué.
2. **Les organisateurs** (clubs, enseignants, administration) : ils
   veulent publier un événement, suivre les inscriptions en temps réel
   et savoir combien de chaises préparer.
3. **L'administration** : elle veut une vision d'ensemble de la vie
   étudiante et des statistiques de participation par filière.

## Solution proposée

**CampusLink** : une application web unique qui regroupe tous les événements
du campus.

- Page d'accueil avec les événements de la semaine, triés par date.
- Filtres par catégorie : atelier, conférence, hackathon, club, sport.
- Fiche événement : description, lieu, horaire, places restantes.
- Inscription en un clic avec le compte étudiant.
- Rappel automatique la veille (e-mail ou notification).
- Espace organisateur : créer un événement, voir la liste des inscrits,
  exporter la liste de présence.

## Fonctionnalités du MVP

- [x] Liste des événements avec recherche et filtre par catégorie
- [x] Fiche détaillée d'un événement (lieu, horaire, places restantes)
- [x] Inscription / désinscription en un clic
- [x] Compteur de places restantes en temps réel
- [x] Mes inscriptions (page personnelle de l'étudiant)
- [ ] Rappel automatique la veille de l'événement
- [ ] Espace organisateur avec liste des inscrits

## Hors périmètre

- Paiement en ligne pour les événements payants.
- Application mobile native (le site sera responsive, suffisant pour le MVP).
- Messagerie entre étudiants.
- Gestion des salles et des conflits de planning côté administration.

## Critère de réussite

Si, pendant la semaine de test, au moins 3 clubs publient leurs événements
sur CampusLink et que les étudiants s'inscrivent via la plateforme plutôt
que par message privé, le concept est validé.
