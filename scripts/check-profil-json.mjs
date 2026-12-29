// Test « profil.json » : vérifie le fichier de données publié pour d'autres
// applications (ProfilMatch), après le build.
//
// Contrôles : JSON valide, ids uniques, aucun titre vide, une url https pour
// chaque élément, tous les projets de src/data.ts présents, preuves des
// compétences cohérentes (compétences et ids existants), pas de numéro de
// téléphone.
//
// Utilisation : node scripts/check-profil-json.mjs [chemin/vers/profil.json]

import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "out/profil.json";
const erreurs = [];

let profil;
try {
  profil = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.error(`Échec : ${file} illisible ou JSON invalide → ${e.message}`);
  process.exit(1);
}

const elements = Array.isArray(profil.elements) ? profil.elements : [];
if (profil.version !== 1) erreurs.push(`version attendue 1, trouvée ${JSON.stringify(profil.version)}`);
if (elements.length === 0) erreurs.push("aucun élément");

// Ids uniques.
const vus = new Set();
for (const el of elements) {
  if (typeof el.id !== "string" || el.id === "") erreurs.push(`élément sans id : ${JSON.stringify(el).slice(0, 80)}`);
  else if (vus.has(el.id)) erreurs.push(`id en double : ${el.id}`);
  vus.add(el.id);
}

// Titre non vide et url https pour chaque élément.
for (const el of elements) {
  if (typeof el.titre !== "string" || el.titre.trim() === "") erreurs.push(`titre vide : ${el.id}`);
  let ok = false;
  try {
    ok = new URL(el.url).protocol === "https:";
  } catch {}
  if (!ok) erreurs.push(`url non https : ${el.id} → ${el.url}`);
}

// Tous les projets de src/data.ts, repérés par leur id dans le tableau projets.
const data = readFileSync("src/data.ts", "utf8");
const blocProjets = data.slice(data.indexOf("export const projets"), data.indexOf("export const distinctions"));
const idsProjets = [...blocProjets.matchAll(/^ {4}id: "([^"]+)",$/gm)].map((m) => m[1]);
if (idsProjets.length === 0) erreurs.push("aucun projet trouvé dans src/data.ts");
for (const id of idsProjets) {
  if (!vus.has(`projet:${id}`)) erreurs.push(`projet absent : projet:${id}`);
}

// url d'un projet : son premier lien, sinon l'ancre de sa carte (#projet-<id>).
for (const el of elements.filter((e) => e.type === "projet")) {
  const attendue = el.donnees?.liens?.[0]?.url;
  const id = el.id.replace(/^projet:/, "");
  const ok = attendue ? el.url === attendue : el.url.endsWith(`/#projet-${id}`);
  if (!ok) erreurs.push(`url de ${el.id} : premier lien ou ancre #projet-${id} attendu, trouvé ${el.url}`);
}

// Preuves des compétences : chaque groupe competences: a un champ preuves dont
// les clés sont exactement ses compétences, et chaque id cité existe.
let preuvesCitees = 0;
for (const groupe of elements.filter((el) => el.type === "competences")) {
  const liste = groupe.donnees?.competences ?? [];
  const preuves = groupe.donnees?.preuves;
  if (!preuves || typeof preuves !== "object") {
    erreurs.push(`preuves absentes : ${groupe.id}`);
    continue;
  }
  for (const competence of Object.keys(preuves)) {
    if (!liste.includes(competence)) erreurs.push(`preuve pour une compétence inconnue de ${groupe.id} : « ${competence} »`);
  }
  for (const competence of liste) {
    if (!Array.isArray(preuves[competence])) erreurs.push(`compétence sans entrée dans preuves : ${groupe.id} « ${competence} »`);
  }
  for (const [competence, ids] of Object.entries(preuves)) {
    for (const id of Array.isArray(ids) ? ids : []) {
      preuvesCitees++;
      if (!vus.has(id)) erreurs.push(`id inconnu cité comme preuve de « ${competence} » : ${id}`);
    }
  }
}

// Pas de numéro de téléphone.
const texte = JSON.stringify(profil);
const telephone = data.match(/international: "([^"]+)"/)?.[1];
if (/"telephone"/i.test(texte) || (telephone && texte.includes(telephone)) || texte.includes("+221")) {
  erreurs.push("le numéro de téléphone ne doit pas figurer dans profil.json");
}

console.log(`${file} : ${elements.length} éléments, dont ${idsProjets.length} projets attendus ; ${preuvesCitees} preuves de compétences citées`);
if (erreurs.length > 0) {
  for (const e of erreurs) console.error(`Échec : ${e}`);
  if (process.env.GITHUB_ACTIONS) {
    console.log(`::error title=Test profil.json::${erreurs.length} erreur(s) : ${erreurs.join(" ; ")}`);
  }
  process.exit(1);
}
console.log("OK : profil.json valide, ids uniques, titres et urls corrects, tous les projets présents, preuves des compétences cohérentes.");
