# Task 4 — Présentation (12:00–12:30)

Exporter la présentation en PDF dans ce dossier sous le nom
`04-presentation.pdf`. Voici le contenu des slides.

## Slide 1 — Titre

**CampusLink** — Tous les événements du campus, au même endroit.
Équipe TEST REHEARSAL · Hackathon SOLIWAYS.

## Slide 2 — Le problème

- L'info événements est éparpillée : affiches, stories, WhatsApp, e-mails.
- Les étudiants ratent des ateliers qui les intéressent.
- Les organisateurs ne savent pas combien de personnes viendront.
- Aucun rappel le jour J.

Phrase d'accroche : « Qui ici a déjà découvert un atelier intéressant…
le lendemain de l'atelier ? »

## Slide 3 — La solution

CampusLink centralise les événements du campus :
découvrir → s'inscrire en un clic → recevoir un rappel.
Capture de la page d'accueil avec les filtres par catégorie.

## Slide 4 — Conception DB

Schéma : utilisateurs, categories, evenements, inscriptions, rappels.
Points à souligner : unicité d'inscription, places restantes calculées,
annulation sans suppression (historique conservé).
PostgreSQL pour les relations et les contraintes.

## Slide 5 — Mockup / parcours utilisateur

Montrer le parcours en 4 écrans : accueil filtré → fiche événement →
inscription → mes inscriptions + rappel la veille.
Insister sur le compteur « Plus que 5 places ».

## Slide 6 — Ce qui sera développé (Task 5, Code src)

- Page d'accueil responsive avec recherche et filtres par catégorie.
- Cartes événements avec places restantes en temps réel.
- Inscription / annulation en un clic, état conservé côté navigateur
  pour la démo (branché sur PostgreSQL en production).
- Données de démonstration réalistes (événements de la semaine).

## Slide 7 — Conclusion

Un seul endroit pour la vie du campus : moins d'événements ratés,
des salles dimensionnées juste, des clubs visibles.
Prochaine étape après le hackathon : test avec 3 clubs pilotes.
