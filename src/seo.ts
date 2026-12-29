// Versions « machine » du contenu de data.ts : données structurées schema.org
// (lues par Google) et /llms.txt (résumé en texte brut pour les outils d'IA).
// Tout est dérivé de data.ts : rien à modifier ici pour mettre le site à jour.

import {
  ancreProjet,
  competences,
  distinctions,
  experiences,
  formation,
  liens,
  preuvesCompetences,
  profil,
  projets,
  site,
} from "@/data"
import { images } from "@/generated/images"

const nomComplet = `${profil.prenom} ${profil.nom}`
const url = (chemin: string) => new URL(chemin, site.url).toString()

/** Données structurées schema.org « Person », insérées dans la page en JSON-LD. */
export function personneJsonLd() {
  const etablissements = [...new Set(formation.map((f) => f.etablissement))]
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: nomComplet,
    givenName: profil.prenom,
    familyName: profil.nom,
    url: url("/"),
    image: url(images[profil.photo].src),
    jobTitle: profil.intitule,
    description: profil.presentation,
    email: `mailto:${profil.email}`,
    telephone: profil.telephone.international,
    address: {
      "@type": "PostalAddress",
      addressLocality: profil.localisation.ville,
      addressCountry: profil.localisation.codePays,
    },
    alumniOf: etablissements.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    knowsAbout: [...new Set(competences.flatMap((g) => g.competences))],
    knowsLanguage: profil.langues.map((l) => l.code),
    award: distinctions.filter((d) => d.type === "prix").map((d) => `${d.titre} (${d.date})`),
    sameAs: liens.map((l) => l.url),
  }
}

/** Contenu de /llms.txt (format https://llmstxt.org). */
export function llmsTxt() {
  const lignes: string[] = []
  const ajouter = (...l: string[]) => lignes.push(...l)

  ajouter(`# ${nomComplet}`, "", `> ${profil.titre}. ${profil.localisation.ville}, ${profil.localisation.pays}.`, "")
  ajouter(profil.presentation, "")
  ajouter(
    `Recherche : ${profil.recherche.type.toLowerCase()} de ${profil.recherche.duree}, à partir de ${profil.recherche.debut}, en ${profil.recherche.domaines.join(", ")}.`,
    profil.recherche.precision,
    "",
  )

  ajouter("## Contact", "")
  ajouter(`- Site : ${url("/")}`, `- E-mail : ${profil.email}`, `- Téléphone : ${profil.telephone.affiche}`)
  for (const lien of liens) ajouter(`- ${lien.label} : ${lien.url}`)
  if (profil.cv) ajouter(`- CV (PDF) : ${url(profil.cv)}`)
  ajouter("")

  ajouter("## Compétences", "")
  for (const groupe of competences) {
    ajouter(`### ${groupe.domaine}`, "", groupe.resume, "", `Compétences : ${groupe.competences.join(", ")}.`, "")
  }
  ajouter(`Langues : ${profil.langues.map((l) => `${l.langue} (${l.niveau})`).join(", ")}.`, "")

  ajouter("## Expériences", "")
  for (const e of experiences) {
    ajouter(`### ${e.poste} – ${e.entreprise} (${e.periode})`, "")
    for (const m of e.missions) ajouter(`- ${m}`)
    ajouter("")
  }

  ajouter("## Formation", "")
  for (const f of formation) {
    const option = f.option ? `, option ${f.option}` : ""
    const details = f.details ? ` – ${f.details}` : ""
    ajouter(`- ${f.diplome}${option} – ${f.etablissement} (${f.periode})${details}`)
  }
  ajouter("")

  ajouter("## Projets", "")
  for (const p of projets) {
    ajouter(`### ${p.titre}`, "", `Domaines : ${p.domaines.join(", ")}.`, `Résumé : ${p.resume}`)
    if (p.description) ajouter(p.description)
    if (p.contexte) ajouter(`Contexte : ${p.contexte}`)
    if (p.role) ajouter(`Rôle : ${p.role}`)
    ajouter(`Technologies : ${p.technologies.join(", ")}.`)
    if (Array.isArray(p.resultat)) {
      ajouter("Résultat :")
      for (const point of p.resultat) ajouter(`- ${point}`)
    } else if (p.resultat) {
      ajouter(`Résultat : ${p.resultat}`)
    }
    for (const l of p.liens ?? []) ajouter(`- ${l.label} : ${l.url}`)
    if (p.note) ajouter(`- ${p.note}`)
    ajouter("")
  }

  ajouter("## Distinctions et événements", "")
  for (const d of distinctions) {
    const lieu = d.lieu ? `, ${d.lieu}` : ""
    const description = d.description ? ` : ${d.description}` : ""
    const type = d.type === "prix" ? "Prix" : "Participation"
    ajouter(`- ${type} – ${d.titre} (${d.date}${lieu})${description}`)
  }

  return lignes.join("\n").trimEnd() + "\n"
}

/** Ancre d'une section de la page d'accueil, en adresse absolue. */
const section = (ancre: string) => url(`/#${ancre}`)

/** « Cybersécurité & réseaux » → « cybersecurite-reseaux ». */
const slug = (texte: string) =>
  texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

/**
 * Contenu de /profil.json : le contenu de data.ts sous forme de données, lu par
 * d'autres applications (ProfilMatch). Chaque élément a un id préfixé et
 * stable (« projet:my-way »), un type, un titre, une url (premier lien du
 * projet, sinon l'ancre de la section) et ses données. Le numéro de téléphone
 * n'y figure pas.
 */
export function profilJson() {
  const elements = [
    {
      id: "profil:presentation",
      type: "presentation",
      titre: nomComplet,
      url: section("Home"),
      donnees: {
        titre: profil.titre,
        intitule: profil.intitule,
        presentation: profil.presentation,
        localisation: profil.localisation,
      },
    },
    {
      id: "profil:recherche",
      type: "recherche",
      titre: `${profil.recherche.type} de ${profil.recherche.duree}`,
      url: section("Home"),
      donnees: profil.recherche,
    },
    {
      id: "profil:langues",
      type: "langues",
      titre: "Langues",
      url: section("Competences"),
      donnees: { langues: profil.langues },
    },
    {
      id: "profil:contact",
      type: "contact",
      titre: "Contact",
      url: section("Home"),
      donnees: {
        email: profil.email,
        site: url("/"),
        liens: liens.map((l) => ({ label: l.label, url: l.url })),
        ...(profil.cv && { cv: url(profil.cv) }),
      },
    },
    ...competences.map((g) => ({
      id: `competences:${slug(g.domaine)}`,
      type: "competences",
      titre: g.domaine,
      url: section("Competences"),
      donnees: {
        resume: g.resume,
        competences: g.competences,
        // Ids des éléments qui prouvent chaque compétence ; [] : sans preuve.
        preuves: Object.fromEntries(g.competences.map((c) => [c, preuvesCompetences[c] ?? []])),
      },
    })),
    ...experiences.map((e) => ({
      id: `exp:${e.id}`,
      type: "experience",
      titre: `${e.poste} – ${e.entreprise}`,
      url: section("Experiences"),
      donnees: { poste: e.poste, entreprise: e.entreprise, periode: e.periode, missions: e.missions },
    })),
    ...formation.map(({ id, ...f }) => ({
      id: `formation:${id}`,
      type: "formation",
      titre: f.diplome,
      url: section("Formation"),
      donnees: f,
    })),
    ...projets.map(({ id, titre, image, imageAlt, ...p }) => ({
      id: `projet:${id}`,
      type: "projet",
      titre,
      url: p.liens?.[0]?.url ?? section(ancreProjet(id)),
      donnees: {
        ...p,
        ...(image && { image: url(images[image].src), imageAlt: imageAlt ?? `Aperçu du projet ${titre}` }),
      },
    })),
    ...distinctions.map((d) => ({
      id: `distinction:${d.id}`,
      type: "distinction",
      titre: d.titre,
      url: section("Distinctions"),
      donnees: { type: d.type, date: d.date, lieu: d.lieu, description: d.description },
    })),
  ]
  verifierPreuvesCompetences(new Set(elements.map((e) => e.id)))
  return { version: 1, elements }
}

/**
 * Fait échouer le build si preuvesCompetences cite une compétence absente de
 * `competences` (elle serait ignorée sans bruit) ou un id absent de profil.json.
 */
function verifierPreuvesCompetences(ids: Set<string>) {
  const libelles = new Set(competences.flatMap((g) => g.competences))
  const erreurs: string[] = []
  for (const [competence, preuves] of Object.entries(preuvesCompetences)) {
    if (!libelles.has(competence)) erreurs.push(`compétence inconnue : « ${competence} »`)
    for (const id of preuves) if (!ids.has(id)) erreurs.push(`id inconnu pour « ${competence} » : ${id}`)
  }
  if (erreurs.length > 0) {
    throw new Error(`preuvesCompetences (src/data.ts) : ${erreurs.join(" ; ")}`)
  }
}
