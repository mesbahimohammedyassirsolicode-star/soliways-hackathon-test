# Task 3 — Mockup (10:30–12:00)

## Support de la maquette

Pas de Figma le jour J (compte/réseau non garantis) : la maquette est le
**prototype HTML/CSS livré dans `src/`**, dont chaque écran ci-dessous
décrit la structure exacte. Les identifiants (`#menu`, `#creneaux`, …)
sont ceux du code livré en Task 5 — ce qui est décrit ici est démontrable,
pas un dessin d'intention.

```
┌─────────────────────────────────────────────────┐
│ RestoFlash      Menu du jour · Comptoir retrait │  ← en-tête fixe
├─────────────────────────────────────────────────┤
│ ÉCRAN 1 — Menu du jour (#menu)                  │
│ [Entrées] [Plats] [Desserts] — 9 cartes plat    │
├─────────────────────────────────────────────────┤
│ ÉCRAN 2 — Créneau + commande (#creneaux)        │
│ 11:30 11:45 12:00 12:15 12:30 · places restantes│
│ Récap : plat choisi · prix · bouton Commander   │
├─────────────────────────────────────────────────┤
│ ÉCRAN 3 — Mes commandes (#commandes)            │
│ RF-1042 · plat · créneau · statut · Annuler     │
├─────────────────────────────────────────────────┤
│ ÉCRAN 4 — Comptoir (#comptoir)                  │
│ Par créneau : nb de couverts par plat           │
│ Boutons : Marquer prête → Marquer retirée       │
└─────────────────────────────────────────────────┘
```

## Écran 1 — Menu du jour (`#menu`)

- [x] Titre « Menu du jour » et grille des **9 plats** en 3 rangées
  étiquetées Entrées / Plats / Desserts.
- [x] Chaque carte plat : nom, **prix en dirhams** (ex. « 28,00 DH »),
  **allergènes** quand il y en a (ex. « gluten, oeuf, poisson » sur les
  bricks au thon ; rien si aucun), et bouton « Choisir ».
- [x] Un seul plat sélectionné à la fois : la carte choisie est surlignée
  et le récapitulatif de l'écran 2 se met à jour.
- [x] État plat épuisé : aucun plat de la démo n'est marqué épuisé
  (le champ `disponible` de la table `plats` le prévoit).

## Écran 2 — Choix du créneau et commande (`#creneaux`, `#recap`)

- [x] **5 boutons créneau** de 15 minutes : 11:30, 11:45, 12:00, 12:15,
  12:30, chacun avec ses places restantes (ex. « 12:00–12:15 · plus que
  3 places » quand il reste moins de 10 places).
- [x] Un créneau **complet est désactivé** et affiche « Complet »
  (capacité 40 − réservations de la démo ≤ 0).
- [x] Récapitulatif : plat choisi, prix total, créneau choisi, prix
  rappelé « à payer au comptoir ».
- [x] Bouton « Commander » **désactivé** tant qu'un plat ou un créneau
  manque ; au clic, confirmation immédiate avec le code de retrait
  `RF-####` et passage de la commande en « En préparation ».
- [x] La place du créneau diminue de 1 **dans la même seconde** (le
  compteur est recalculé depuis les commandes actives).

## Écran 3 — Mes commandes et suivi (`#commandes`)

- [x] Liste des commandes de l'étudiant connecté (Sara en démo) : code
  `RF-####`, plat, créneau, prix, **statut** (« En préparation » →
  « Prête » → « Retirée »).
- [x] Bouton « Annuler » visible uniquement pour une commande « En
  préparation » ; l'annulation libère la place du créneau (le compteur de
  l'écran 2 remonte de 1) et la commande reste affichée avec le statut
  « Annulée » (aucune suppression, comme en base).
- [x] État vide au premier lancement après « Réinitialiser la démo » :
  « Aucune commande pour le moment — choisis un plat ci-dessus ».

## Écran 4 — Vue comptoir de Nadia (`#comptoir`)

- [x] Pour chaque créneau : nombre total de commandes actives et détail
  **par plat** (« À préparer : 1 × Poulet rôti, frites, 1 × Pâtes sauce
  tomate » sur le créneau 12:00–12:15 au chargement de la démo, seed
  RF-1004/RF-1005) — c'est la préparation de Nadia.
- [x] Par commande active : code `RF-####`, plat, bouton d'action selon
  le statut : « Marquer prête » (depuis En préparation), puis
  « Marquer retirée » (depuis Prête).
- [x] L'annulation côté étudiant (écran 3) retire immédiatement la ligne
  du comptoir et décrémente le compte du plat.

## Parcours principal chronométré (le script de démo, < 2 minutes)

1. **0:00** — Sara ouvre la page à 11:52 entre deux cours. Écran 1 : elle
   voit les allergènes des bricks (« gluten, oeuf, poisson ») sans avoir
   à demander au comptoir.
2. **0:20** — Elle choisit « Poulet rôti, frites — 28,00 DH ».
3. **0:40** — Écran 2 : le créneau 12:00–12:15 affiche « plus que 3
   places » (37/40 déjà réservées dans la démo). Elle le choisit et
   commande. Code `RF-1009` affiché (prochain code après le seed
   `RF-1001`…`RF-1008`), commande en préparation.
4. **1:00** — L'écran 2 passe à « plus que 2 places » sur ce créneau ;
   l'écran 4 (comptoir) montre +1 poulet rôti au détail 12:00–12:15
   (2 × poulet au total avec le seed `RF-1004`).
5. **1:20** — Nadia clique « Marquer prête » : l'écran 3 de Sara passe à
   « Prête » sans rechargement. Sara annule une deuxième commande de test
   pour montrer la place libérée.

## Choix de design

- **Mobile d'abord**, une colonne : l'étudiant commande debout entre deux
  cours, pouce droit, en moins d'une minute.
- **Le chiffre avant le décor** : places restantes et prix sont les deux
  informations les plus grosses de chaque écran ; aucun stock photo.
- **Une couleur d'accent** (orange, couleur « appétit » et alerte file),
  fonds clairs, contraste AA vérifié à l'œil sur les statuts : orange =
  en préparation, vert = prête, gris = retirée/annulée.
- **Aucun réseau** : pas de police distante, pas de CDN — les écrans
  s'affichent identiques hors ligne le jour du pitch.
