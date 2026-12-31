# SOLIWAYS Hackathon — CampusLink

**Équipe :** TEST REHEARSAL
**Membres :** Test Leader (chef d'équipe, full-stack) · Test Member (front-end & design)
**Thématique :** Vie étudiante et services du campus

## Le projet en une phrase

CampusLink est une application web qui centralise tous les événements du campus
(ateliers, conférences, hackathons, clubs) et permet aux étudiants de s'y
inscrire en un clic, avec rappel automatique avant l'événement.

## Pourquoi ce projet ?

Aujourd'hui, les informations sur les événements étudiants sont éparpillées :
affiches dans les couloirs, stories Instagram, groupes WhatsApp, e-mails que
personne ne lit. Résultat : les étudiants ratent des ateliers qui les
intéressent, et les organisateurs ne savent jamais combien de personnes
viendront réellement. CampusLink donne un seul endroit fiable pour découvrir,
s'inscrire et recevoir un rappel.

## Livrables

| Task | Fichier |
|---|---|
| 1. Idée | `docs/01-idee.md` |
| 2. Conception DB | `docs/02-conception-db.md` |
| 3. Mockup | `docs/03-mockup/` |
| 4. Présentation | `docs/04-presentation.md` (export PDF : `04-presentation.pdf`) |
| 5. Code src | `src/` |

## Lancer le projet

Le MVP est une application statique sans dépendances :

```bash
cd src
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Ou ouvrir directement `src/index.html` dans un navigateur.

## Démo

Démo locale : page d'accueil avec la liste des événements du campus, filtre
par catégorie, inscription en un clic et compteur de places restantes.
Les données de démonstration sont dans `src/app.js`.
