"use strict";

/* CampusLink — démo Task 5.
   En production, ces données viendraient de l'API branchée sur
   PostgreSQL (voir docs/02-conception-db.md) ; les inscriptions
   seraient des lignes de la table `inscriptions`. */

const CATEGORIES = {
  atelier:    { label: "Atelier",    color: "#0e7c86" },
  conference: { label: "Conférence", color: "#7c3aed" },
  hackathon:  { label: "Hackathon",  color: "#b91c1c" },
  club:       { label: "Club",       color: "#d97706" },
  sport:      { label: "Sport",      color: "#15803d" },
};

const EVENTS = [
  {
    id: 1, categorie: "atelier",
    titre: "Atelier Git & GitHub pour débutants",
    description: "Clone, commit, push, pull request : les gestes de base " +
      "pour travailler en équipe sans écraser le code des autres. " +
      "Apporte ton ordinateur, on pratique sur un vrai dépôt.",
    lieu: "Salle B12", date: "Jeudi 14h00 – 16h00",
    organisateur: "Club Dev", placesTotales: 30, inscrits: 22,
  },
  {
    id: 2, categorie: "conference",
    titre: "L'IA générative dans le métier de développeur",
    description: "Un ingénieur d'une agence tangéroise raconte comment " +
      "son équipe utilise les assistants IA au quotidien, ce qui marche " +
      "et les pièges à éviter.",
    lieu: "Amphithéâtre", date: "Mercredi 10h00 – 11h30",
    organisateur: "Administration", placesTotales: 120, inscrits: 87,
  },
  {
    id: 3, categorie: "hackathon",
    titre: "Mini-hackathon : apps pour le campus",
    description: "Une journée, des équipes de 2 à 3, un thème annoncé le " +
      "matin même. Jury d'enseignants et trophées pour le top 3.",
    lieu: "Open space", date: "Samedi 08h00 – 18h00",
    organisateur: "SOLIWAYS", placesTotales: 60, inscrits: 54,
  },
  {
    id: 4, categorie: "club",
    titre: "Club robotique : première réunion",
    description: "Présentation du club, des projets de l'année et des " +
      "kits Arduino disponibles. Débutants bienvenus.",
    lieu: "Labo électronique", date: "Mardi 17h00 – 18h30",
    organisateur: "Club Robotique", placesTotales: 25, inscrits: 25,
  },
  {
    id: 5, categorie: "atelier",
    titre: "Figma : maquettes en une après-midi",
    description: "Auto-layout, composants et prototypage interactif : " +
      "repars avec la maquette cliquable de ton projet de fin de module.",
    lieu: "Salle C04", date: "Vendredi 14h00 – 17h00",
    organisateur: "Club Design", placesTotales: 20, inscrits: 13,
  },
  {
    id: 6, categorie: "sport",
    titre: "Tournoi de futsal inter-filières",
    description: "Équipes de 5, phase de poules puis élimination directe. " +
      "Inscription par équipe auprès du bureau des sports.",
    lieu: "Terrain du campus", date: "Dimanche 09h00 – 13h00",
    organisateur: "Bureau des sports", placesTotales: 80, inscrits: 41,
  },
];

const STORAGE_KEY = "campuslink-inscriptions";
let mesInscriptions = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let filtreActif = "tous";
let recherche = "";

function placesRestantes(event) {
  const bonus = mesInscriptions.has(event.id) ? 1 : 0;
  return event.placesTotales - event.inscrits - bonus;
}

function sauvegarder() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...mesInscriptions]));
}

function basculerInscription(id) {
  if (mesInscriptions.has(id)) mesInscriptions.delete(id);
  else mesInscriptions.add(id);
  sauvegarder();
  rendre();
}

function rendreFiltres() {
  const nav = document.getElementById("filters");
  const entrees = [["tous", "Tous"],
    ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label + "s"])];
  nav.innerHTML = "";
  for (const [cle, label] of entrees) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.className = cle === filtreActif ? "active" : "";
    btn.addEventListener("click", () => { filtreActif = cle; rendre(); });
    nav.appendChild(btn);
  }
}

function rendre() {
  rendreFiltres();
  document.getElementById("my-count").textContent = mesInscriptions.size;

  const visibles = EVENTS.filter((e) => {
    if (filtreActif !== "tous" && e.categorie !== filtreActif) return false;
    const texte = (e.titre + " " + e.lieu + " " + e.organisateur).toLowerCase();
    return texte.includes(recherche.toLowerCase());
  });

  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  document.getElementById("empty").hidden = visibles.length > 0;

  for (const event of visibles) {
    const cat = CATEGORIES[event.categorie];
    const restantes = placesRestantes(event);
    const inscrit = mesInscriptions.has(event.id);

    const card = document.createElement("article");
    card.className = "card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.style.background = cat.color;
    badge.textContent = cat.label;

    const titre = document.createElement("h2");
    titre.textContent = event.titre;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `${event.date} · ${event.lieu} · par ${event.organisateur}`;

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = event.description;

    const places = document.createElement("p");
    places.className = "places" + (restantes <= 0 ? " full" : restantes < 10 ? " low" : "");
    places.textContent = restantes <= 0
      ? "Complet"
      : restantes < 10
        ? `Plus que ${restantes} places !`
        : `${restantes} places restantes`;

    const btn = document.createElement("button");
    if (inscrit) {
      btn.textContent = "Inscrit ✓ — Annuler";
      btn.className = "registered";
    } else if (restantes <= 0) {
      btn.textContent = "Complet";
      btn.disabled = true;
    } else {
      btn.textContent = "Je m'inscris";
    }
    btn.addEventListener("click", () => basculerInscription(event.id));

    card.append(badge, titre, meta, desc, places, btn);
    grid.appendChild(card);
  }
}

document.getElementById("search").addEventListener("input", (e) => {
  recherche = e.target.value;
  rendre();
});

rendre();
