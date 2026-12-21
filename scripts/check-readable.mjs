// Test « lisibilité » : vérifie que le HTML produit par le build contient
// réellement le contenu du portfolio, lisible sans exécuter de JavaScript
// (ce que voient les moteurs de recherche simples et les aperçus de liens).
//
// Tant que le site n'est pas pré-rendu, dist/index.html ne contient qu'une
// <div id="root"></div> vide : ce test échoue, c'est attendu.
//
// Utilisation : node scripts/check-readable.mjs [chemin/vers/index.html]

import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "dist/index.html";
const html = readFileSync(file, "utf8");

// On ne garde que le <body>, sans les scripts ni les styles : le <title>
// contient déjà le nom et ne doit pas faire passer le test à tort.
const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? "")
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/<style[\s\S]*?<\/style>/gi, "");
const entites = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const text = body
  .replace(/<[^>]+>/g, " ")
  // Décode les entités HTML (&amp; → &, &#x27; → ', …) pour comparer le texte affiché.
  .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(Number(e[1].toLowerCase() === "x" ? "0" + e.slice(1) : e.slice(1))) : (entites[e] ?? m),
  )
  .replace(/\s+/g, " ")
  .trim();

const expected = [
  // Nom et sections
  "Aliou Thiam",
  "Compétences",
  "Expériences",
  "Formation",
  "Mes Projets",
  "Distinctions",
  // Les 4 domaines de recherche de stage
  "Data & IA",
  "Cloud / DevOps",
  "Cybersécurité",
  "Développement logiciel",
  // Disponibilité
  "stage de fin d'études",
  "février-mars 2027",
];
const missing = expected.filter((s) => !text.toLowerCase().includes(s.toLowerCase()));

console.log(`${file} : ${text.length} caractères de texte visible dans le <body>`);
if (missing.length > 0) {
  console.error(`Échec : texte introuvable dans le HTML généré → ${missing.join(", ")}`);
  console.error("Le contenu n'apparaît qu'après exécution du JavaScript (site non pré-rendu).");
  // Dans GitHub Actions, cette ligne spéciale crée une annotation visible dans
  // le résumé de l'exécution, même quand l'étape est en continue-on-error.
  if (process.env.GITHUB_ACTIONS) {
    console.log(`::warning title=Test de lisibilité::HTML sans contenu texte (manque : ${missing.join(", ")})`);
  }
  process.exit(1);
}
console.log("OK : le nom et les sections sont présents dans le HTML statique.");
