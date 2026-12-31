# Task 5 — Code src (13:30–16:30)

Application CampusLink : liste des événements du campus, filtres par
catégorie, recherche, inscription en un clic avec compteur de places
restantes.

## Stack

- HTML5 / CSS3 / JavaScript vanilla (aucune dépendance, aucun build).
- Données de démonstration dans `app.js` (en production : API + PostgreSQL,
  voir `docs/02-conception-db.md`).
- État des inscriptions conservé dans `localStorage` pour la démo.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page principale : en-tête, filtres, grille d'événements |
| `style.css` | Mise en page responsive, cartes, badges par catégorie |
| `app.js` | Données, rendu des cartes, filtres, recherche, inscriptions |

## Installation et lancement

```bash
cd src
python3 -m http.server 8000
# ouvrir http://localhost:8000
```

Ou ouvrir `index.html` directement dans le navigateur.

## Fonctionnalités livrées

- Recherche par mot-clé (titre, lieu, organisateur).
- Filtres par catégorie : atelier, conférence, hackathon, club, sport.
- Places restantes calculées et affichées sur chaque carte ;
  alerte visuelle sous 10 places, « Complet » à 0.
- Inscription / annulation en un clic, compteur mis à jour immédiatement,
  choix conservés après rechargement de la page.
- Compteur « Mes inscriptions » dans l'en-tête.
