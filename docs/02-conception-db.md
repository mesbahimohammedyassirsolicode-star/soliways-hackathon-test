# Task 2 — Conception DB (09:30–10:30)

## Schéma (MCD décrit en texte)

```
UTILISATEUR (id, nom, prenom, email, mot_de_passe_hash, role, filiere, cree_le)
CATEGORIE   (id, nom, couleur)
EVENEMENT   (id, titre, description, lieu, date_debut, date_fin,
             places_totales, image_url, statut, #categorie_id,
             #organisateur_id)
INSCRIPTION (id, #utilisateur_id, #evenement_id, inscrit_le, statut)
RAPPEL      (id, #inscription_id, canal, envoye_le)
```

Relations :

- Un **UTILISATEUR** peut organiser plusieurs **EVENEMENT** (1,N) ;
  un événement a un seul organisateur (1,1).
- Une **CATEGORIE** regroupe plusieurs **EVENEMENT** (1,N) ;
  un événement appartient à une seule catégorie (1,1).
- Un **UTILISATEUR** peut s'inscrire à plusieurs **EVENEMENT** (0,N)
  et un événement accueille plusieurs utilisateurs (0,N) : la relation
  N,N est portée par la table **INSCRIPTION**.
- Une **INSCRIPTION** peut générer plusieurs **RAPPEL** (0,N) ;
  un rappel concerne une seule inscription (1,1).

Contrainte d'unicité : un utilisateur ne peut s'inscrire qu'une seule fois
au même événement — clé unique sur `(utilisateur_id, evenement_id)` dans
INSCRIPTION. Le nombre de places restantes est calculé :
`places_totales - COUNT(inscriptions confirmées)`.

## Tables

| Table | Champs principaux | Relations |
|---|---|---|
| utilisateurs | id, nom, prenom, email (unique), mot_de_passe_hash, role (`etudiant`/`organisateur`/`admin`), filiere, cree_le | organise → evenements ; s'inscrit via inscriptions |
| categories | id, nom, couleur | 1 catégorie → N evenements |
| evenements | id, titre, description, lieu, date_debut, date_fin, places_totales, image_url, statut (`brouillon`/`publie`/`annule`), categorie_id, organisateur_id | categorie_id → categories ; organisateur_id → utilisateurs |
| inscriptions | id, utilisateur_id, evenement_id, inscrit_le, statut (`confirmee`/`annulee`/`liste_attente`) | utilisateur_id → utilisateurs ; evenement_id → evenements ; unique (utilisateur_id, evenement_id) |
| rappels | id, inscription_id, canal (`email`/`notification`), envoye_le | inscription_id → inscriptions |

## Exemples de requêtes

Événements de la semaine avec places restantes :

```sql
SELECT e.titre, e.date_debut, e.lieu,
       e.places_totales - COUNT(i.id) AS places_restantes
FROM evenements e
LEFT JOIN inscriptions i
  ON i.evenement_id = e.id AND i.statut = 'confirmee'
WHERE e.statut = 'publie'
  AND e.date_debut BETWEEN now() AND now() + interval '7 days'
GROUP BY e.id
ORDER BY e.date_debut;
```

Mes inscriptions à venir :

```sql
SELECT e.titre, e.date_debut, e.lieu
FROM inscriptions i
JOIN evenements e ON e.id = i.evenement_id
WHERE i.utilisateur_id = $1 AND i.statut = 'confirmee'
  AND e.date_debut > now()
ORDER BY e.date_debut;
```

## Choix techniques

- **PostgreSQL** : relations nombreuses, contraintes d'unicité et calculs
  d'agrégation (places restantes) — un SGBD relationnel est le choix
  naturel. Les clés étrangères garantissent qu'on ne peut pas s'inscrire
  à un événement supprimé.
- **Statuts en énumérations** plutôt qu'en booléens, pour gérer la liste
  d'attente et l'annulation sans perdre l'historique.
- **Pas de suppression physique** des inscriptions : on passe le statut à
  `annulee`, ce qui libère la place et garde une trace pour les
  statistiques.
- Index sur `evenements(date_debut)` et `inscriptions(evenement_id)` pour
  la page d'accueil et le compteur de places.
