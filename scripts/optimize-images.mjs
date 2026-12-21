// Optimise les images de src/assets/ avant le build (et avant `npm run dev`).
//
// Pour chaque image, génère des versions AVIF et WebP à plusieurs largeurs
// dans public/img/ (non versionné), puis écrit src/generated/images.ts :
// la liste des images connues, leurs dimensions et leurs `srcset`. Le
// composant <Picture> s'en sert, et data.ts n'accepte que ces noms d'images.
//
// Les fichiers déjà à jour ne sont pas régénérés : seul le premier lancement
// est un peu long.

import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "src/assets";
const SORTIE = "public/img";
const MANIFESTE = "src/generated/images.ts";

// Largeurs générées (en pixels) selon le dossier, calées sur la taille
// d'affichage : 1× et 2× (écrans haute densité).
const LARGEURS = {
  techno: [96, 192], // pastilles de compétences (96 px affichés)
  projects: [480, 960], // cartes de projets (jusqu'à ~450 px affichés)
  default: [384, 768], // photos (384 px affichés)
};
const FORMATS = [
  ["avif", { quality: 50 }],
  ["webp", { quality: 75 }],
];
const EXTENSIONS = /\.(png|jpe?g|webp)$/i;

async function lister(dossier) {
  const entrees = await readdir(dossier, { withFileTypes: true });
  const fichiers = await Promise.all(
    entrees.map((e) => {
      const chemin = path.join(dossier, e.name);
      return e.isDirectory() ? lister(chemin) : EXTENSIONS.test(e.name) ? [chemin] : [];
    }),
  );
  return fichiers.flat();
}

async function aJour(cible, dateSource) {
  try {
    return (await stat(cible)).mtimeMs >= dateSource;
  } catch {
    return false;
  }
}

const manifeste = {};
const produits = new Set();
let generes = 0;

for (const fichier of (await lister(SOURCE)).sort()) {
  const cle = path.relative(SOURCE, fichier).split(path.sep).join("/");
  const dossier = cle.includes("/") ? cle.split("/")[0] : "default";
  const dateSource = (await stat(fichier)).mtimeMs;

  const meta = await sharp(fichier).metadata();
  // Dimensions après correction de l'orientation EXIF (photos de téléphone).
  const { width, height } = meta.autoOrient ?? meta;
  let largeurs = (LARGEURS[dossier] ?? LARGEURS.default).filter((l) => l <= width);
  if (largeurs.length === 0) largeurs = [width];

  const srcset = {};
  for (const [format, options] of FORMATS) {
    srcset[format] = [];
    for (const largeur of largeurs) {
      const nom = `${cle.replace(EXTENSIONS, "")}-${largeur}.${format}`;
      const cible = path.join(SORTIE, nom);
      produits.add(path.normalize(cible));
      if (!(await aJour(cible, dateSource))) {
        await mkdir(path.dirname(cible), { recursive: true });
        await sharp(fichier).rotate().resize({ width: largeur }).toFormat(format, options).toFile(cible);
        generes++;
      }
      srcset[format].push(`/img/${nom} ${largeur}w`);
    }
  }

  const plusGrande = largeurs.at(-1);
  manifeste[cle] = {
    width: plusGrande,
    height: Math.round((height * plusGrande) / width),
    avif: srcset.avif.join(", "),
    webp: srcset.webp.join(", "),
    src: srcset.webp.at(-1).split(" ")[0],
  };
}

// Supprime les versions d'images qui ont été retirées de src/assets/.
async function nettoyer(dossier) {
  let entrees;
  try {
    entrees = await readdir(dossier, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entrees) {
    const chemin = path.join(dossier, e.name);
    if (e.isDirectory()) await nettoyer(chemin);
    else if (!produits.has(path.normalize(chemin))) await rm(chemin);
  }
}
await nettoyer(SORTIE);

await mkdir(path.dirname(MANIFESTE), { recursive: true });
await writeFile(
  MANIFESTE,
  `// Fichier généré par scripts/optimize-images.mjs : ne pas modifier à la main.\n\n` +
    `export const images = ${JSON.stringify(manifeste, null, 2)} as const;\n\n` +
    `export type ImageKey = keyof typeof images;\n`,
);

console.log(`Images : ${Object.keys(manifeste).length} sources, ${generes} fichier(s) généré(s).`);
