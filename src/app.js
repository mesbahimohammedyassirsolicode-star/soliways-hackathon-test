"use strict";

/* RestoFlash — démo Task 5, 100 % hors ligne.
   Données seed alignées sur src/schema.sql :
   - 9 plats (prix en centimes de dirham),
   - 5 créneaux de 15 min, capacité 40 chacun,
   - 8 commandes seed RF-1001..RF-1008 couvrant les 4 statuts.
   Le compteur `reservesComptoir` par créneau représente les réservations
   déjà prises au comptoir hors application dans la démo ; au chargement,
   le créneau 12:00–12:15 totalise 35 + 2 seed actives = 37/40 réservées,
   donc 3 places restantes affichées.
   En production, chaque commande serait une ligne de la table `commandes`
   (voir docs/02-conception-db.md) ; ici elles vivent dans localStorage. */

const ETUDIANTE_DEMO = { id: 1, nom: "Bennani", prenom: "Sara", filiere: "2e année" };

const PLATS = [
  { id: 1, nom: "Salade marocaine",       categorie: "entree",  prixCentimes: 800,  allergenes: "" },
  { id: 2, nom: "Harira",                 categorie: "entree",  prixCentimes: 700,  allergenes: "céleri" },
  { id: 3, nom: "Bricks au thon",         categorie: "entree",  prixCentimes: 1000, allergenes: "gluten, oeuf, poisson" },
  { id: 4, nom: "Poulet rôti, frites",    categorie: "plat",    prixCentimes: 2800, allergenes: "" },
  { id: 5, nom: "Tajine kefta aux oeufs", categorie: "plat",    prixCentimes: 2600, allergenes: "oeuf" },
  { id: 6, nom: "Pâtes sauce tomate",     categorie: "plat",    prixCentimes: 2200, allergenes: "gluten" },
  { id: 7, nom: "Flan maison",            categorie: "dessert", prixCentimes: 600,  allergenes: "lait, oeuf" },
  { id: 8, nom: "Salade de fruits",       categorie: "dessert", prixCentimes: 800,  allergenes: "" },
  { id: 9, nom: "Yaourt nature",          categorie: "dessert", prixCentimes: 500,  allergenes: "lait" },
];

const CATEGORIES = { entree: "Entrées", plat: "Plats", dessert: "Desserts" };

const CRENEAUX = [
  { id: 1, debut: "11:30", fin: "11:45", capacite: 40, reservesComptoir: 32 },
  { id: 2, debut: "11:45", fin: "12:00", capacite: 40, reservesComptoir: 17 },
  { id: 3, debut: "12:00", fin: "12:15", capacite: 40, reservesComptoir: 35 },
  { id: 4, debut: "12:15", fin: "12:30", capacite: 40, reservesComptoir: 8 },
  { id: 5, debut: "12:30", fin: "12:45", capacite: 40, reservesComptoir: 20 },
];

const COMMANDES_SEED = [
  { id: 1, code: "RF-1001", statut: "retiree",        etudiantId: 1, prenom: "Sara",  platId: 4, creneauId: 1 },
  { id: 2, code: "RF-1002", statut: "retiree",        etudiantId: 2, prenom: "Karim", platId: 6, creneauId: 1 },
  { id: 3, code: "RF-1003", statut: "prete",          etudiantId: 1, prenom: "Sara",  platId: 5, creneauId: 2 },
  { id: 4, code: "RF-1004", statut: "en_preparation", etudiantId: 2, prenom: "Karim", platId: 4, creneauId: 3 },
  { id: 5, code: "RF-1005", statut: "en_preparation", etudiantId: 1, prenom: "Sara",  platId: 6, creneauId: 3 },
  { id: 6, code: "RF-1006", statut: "en_preparation", etudiantId: 2, prenom: "Karim", platId: 4, creneauId: 4 },
  { id: 7, code: "RF-1007", statut: "annulee",        etudiantId: 1, prenom: "Sara",  platId: 7, creneauId: 4 },
  { id: 8, code: "RF-1008", statut: "prete",          etudiantId: 2, prenom: "Karim", platId: 8, creneauId: 5 },
];

const STATUTS_ACTIFS = ["en_preparation", "prete"];
const STATUT_LABELS = {
  en_preparation: "En préparation",
  prete: "Prête",
  retiree: "Retirée",
  annulee: "Annulée",
};

const STORAGE_KEY = "restoflash-commandes-v1";

let commandes = chargerCommandes();
let platChoisiId = null;
let creneauChoisiId = null;

function chargerCommandes() {
  try {
    const brut = localStorage.getItem(STORAGE_KEY);
    if (brut) {
      const parsed = JSON.parse(brut);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { /* localStorage indisponible : on repart du seed */ }
  return JSON.parse(JSON.stringify(COMMANDES_SEED));
}

function sauvegarder() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(commandes)); } catch (e) { /* démo sans persistance */ }
}

function platParId(id) { return PLATS.find((p) => p.id === id); }
function creneauParId(id) { return CRENEAUX.find((c) => c.id === id); }

function prixAffiche(centimes) {
  const dhs = centimes / 100;
  return dhs.toFixed(2).replace(".", ",") + " DH";
}

function commandesActives(creneauId) {
  return commandes.filter((cm) => cm.creneauId === creneauId && STATUTS_ACTIFS.includes(cm.statut));
}

function placesRestantes(creneau) {
  return creneau.capacite - creneau.reservesComptoir - commandesActives(creneau.id).length;
}

function prochainCode() {
  const max = commandes.reduce((m, cm) => {
    const n = parseInt(String(cm.code).replace("RF-", ""), 10);
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 1008);
  return "RF-" + (max + 1);
}

function commander() {
  if (!platChoisiId || !creneauChoisiId) return;
  const creneau = creneauParId(creneauChoisiId);
  if (placesRestantes(creneau) <= 0) return;
  const nouvelle = {
    id: Math.max(...commandes.map((cm) => cm.id), 8) + 1,
    code: prochainCode(),
    statut: "en_preparation",
    etudiantId: ETUDIANTE_DEMO.id,
    prenom: ETUDIANTE_DEMO.prenom,
    platId: platChoisiId,
    creneauId: creneauChoisiId,
  };
  commandes.push(nouvelle);
  sauvegarder();
  rendre();
  document.getElementById("confirmation").textContent = "Commande " + nouvelle.code +
    " confirmée (" + platParId(nouvelle.platId).nom + ", créneau " + creneau.debut +
    "–" + creneau.fin + ") : présente ce code au comptoir retrait.";
}

function changerStatut(id, nouveauStatut) {
  const cm = commandes.find((c) => c.id === id);
  if (cm) { cm.statut = nouveauStatut; sauvegarder(); rendre(); }
}

function rendreMenu() {
  const conteneur = document.getElementById("menu-list");
  conteneur.innerHTML = "";
  for (const [cle, label] of Object.entries(CATEGORIES)) {
    const titre = document.createElement("h3");
    titre.textContent = label;
    conteneur.appendChild(titre);
    const grille = document.createElement("div");
    grille.className = "grid";
    for (const plat of PLATS.filter((p) => p.categorie === cle)) {
      const carte = document.createElement("article");
      carte.className = "card" + (plat.id === platChoisiId ? " selected" : "");
      const nom = document.createElement("h4");
      nom.textContent = plat.nom;
      const prix = document.createElement("p");
      prix.className = "price";
      prix.textContent = prixAffiche(plat.prixCentimes);
      const allergenes = document.createElement("p");
      allergenes.className = "allergenes";
      allergenes.textContent = plat.allergenes ? "Allergènes : " + plat.allergenes : "Sans allergène signalé";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = plat.id === platChoisiId ? "Choisi ✓" : "Choisir";
      btn.setAttribute("aria-pressed", plat.id === platChoisiId ? "true" : "false");
      btn.addEventListener("click", () => { platChoisiId = plat.id; rendre(); });
      carte.append(nom, prix, allergenes, btn);
      grille.appendChild(carte);
    }
    conteneur.appendChild(grille);
  }
}

function rendreCreneaux() {
  const conteneur = document.getElementById("creneaux-list");
  conteneur.innerHTML = "";
  for (const creneau of CRENEAUX) {
    const restantes = placesRestantes(creneau);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot" + (creneau.id === creneauChoisiId ? " selected" : "") + (restantes <= 0 ? " full" : restantes < 10 ? " low" : "");
    btn.disabled = restantes <= 0;
    btn.setAttribute("aria-pressed", creneau.id === creneauChoisiId ? "true" : "false");
    const label = restantes <= 0
      ? creneau.debut + "–" + creneau.fin + " · Complet"
      : creneau.debut + "–" + creneau.fin + " · " +
        (restantes < 10 ? "plus que " + restantes + " place" + (restantes > 1 ? "s" : "") : restantes + " places restantes");
    btn.textContent = label;
    btn.addEventListener("click", () => { creneauChoisiId = creneau.id; rendre(); });
    conteneur.appendChild(btn);
  }

  const plat = platChoisiId ? platParId(platChoisiId) : null;
  const creneau = creneauChoisiId ? creneauParId(creneauChoisiId) : null;
  document.getElementById("recap-plat").textContent = plat
    ? "Plat : " + plat.nom + " — " + prixAffiche(plat.prixCentimes)
    : "Aucun plat choisi pour le moment.";
  document.getElementById("recap-creneau").textContent = creneau
    ? "Créneau de retrait : " + creneau.debut + "–" + creneau.fin
    : "Aucun créneau choisi pour le moment.";
  document.getElementById("recap-prix").textContent = plat
    ? "Total à payer au comptoir : " + prixAffiche(plat.prixCentimes)
    : "";
  document.getElementById("commander").disabled = !(plat && creneau && placesRestantes(creneau) > 0);
}

function ligneCommande(cm, avecEtudiant, avecActionsAgent) {
  const ligne = document.createElement("article");
  ligne.className = "order";
  const plat = platParId(cm.platId);
  const creneau = creneauParId(cm.creneauId);
  const texte = document.createElement("p");
  texte.innerHTML = "";
  const code = document.createElement("strong");
  code.textContent = cm.code;
  texte.append(code, document.createTextNode(
    " · " + plat.nom + " · " + creneau.debut + "–" + creneau.fin + " · " + prixAffiche(plat.prixCentimes) +
    (avecEtudiant ? " · " + cm.prenom : "")));
  const badge = document.createElement("span");
  badge.className = "badge statut-" + cm.statut;
  badge.textContent = STATUT_LABELS[cm.statut];
  ligne.append(texte, badge);

  if (avecActionsAgent && cm.statut === "en_preparation") {
    const btnPrete = document.createElement("button");
    btnPrete.type = "button";
    btnPrete.textContent = "Marquer prête";
    btnPrete.addEventListener("click", () => changerStatut(cm.id, "prete"));
    ligne.appendChild(btnPrete);
  }
  if (avecActionsAgent && cm.statut === "prete") {
    const btnRetiree = document.createElement("button");
    btnRetiree.type = "button";
    btnRetiree.textContent = "Marquer retirée";
    btnRetiree.addEventListener("click", () => changerStatut(cm.id, "retiree"));
    ligne.appendChild(btnRetiree);
  }
  return ligne;
}

function rendreMesCommandes() {
  const conteneur = document.getElementById("mes-commandes-list");
  conteneur.innerHTML = "";
  const miennes = commandes
    .filter((cm) => cm.etudiantId === ETUDIANTE_DEMO.id)
    .sort((a, b) => a.id - b.id);
  document.getElementById("mes-commandes-empty").hidden = miennes.length > 0;
  document.getElementById("my-count").textContent =
    String(miennes.filter((cm) => STATUTS_ACTIFS.includes(cm.statut)).length);
  for (const cm of miennes) {
    const ligne = ligneCommande(cm, false, false);
    if (cm.statut === "en_preparation") {
      const btnAnnuler = document.createElement("button");
      btnAnnuler.type = "button";
      btnAnnuler.className = "danger";
      btnAnnuler.textContent = "Annuler";
      btnAnnuler.addEventListener("click", () => changerStatut(cm.id, "annulee"));
      ligne.appendChild(btnAnnuler);
    }
    conteneur.appendChild(ligne);
  }
}

function rendreComptoir() {
  const conteneur = document.getElementById("comptoir-list");
  conteneur.innerHTML = "";
  for (const creneau of CRENEAUX) {
    const actives = commandesActives(creneau.id).sort((a, b) => a.id - b.id);
    const bloc = document.createElement("div");
    bloc.className = "comptoir-slot";
    const titre = document.createElement("h3");
    titre.textContent = creneau.debut + "–" + creneau.fin + " — " +
      actives.length + " commande(s) application active(s), " +
      placesRestantes(creneau) + " place(s) restante(s) sur " + creneau.capacite;
    bloc.appendChild(titre);

    const parPlat = {};
    for (const cm of actives) {
      const nom = platParId(cm.platId).nom;
      parPlat[nom] = (parPlat[nom] || 0) + 1;
    }
    const detail = document.createElement("p");
    detail.className = "hint";
    detail.textContent = Object.keys(parPlat).length > 0
      ? "À préparer : " + Object.entries(parPlat).map(([n, k]) => k + " × " + n).join(", ")
      : "Aucune commande application sur ce créneau.";
    bloc.appendChild(detail);

    for (const cm of actives) bloc.appendChild(ligneCommande(cm, true, true));
    conteneur.appendChild(bloc);
  }
}

function rendre() {
  rendreMenu();
  rendreCreneaux();
  rendreMesCommandes();
  rendreComptoir();
}

document.getElementById("commander").addEventListener("click", commander);
document.getElementById("reset").addEventListener("click", () => {
  commandes = JSON.parse(JSON.stringify(COMMANDES_SEED));
  platChoisiId = null;
  creneauChoisiId = null;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  sauvegarder();
  document.getElementById("confirmation").textContent = "";
  rendre();
});

rendre();
