// ─────────────────────────────────────────────────────────────────────────────
// CONTENU DU PORTFOLIO
//
// Tout le texte, les liens et les images du site sont ici. Pour mettre le site
// à jour, modifie ce fichier uniquement : les composants s'adaptent seuls.
// Ce même contenu alimente aussi /llms.txt, les données structurées (JSON-LD)
// lues par Google et le sitemap : tout reste cohérent automatiquement.
//
// - Images : chemin relatif à src/assets/ (ex. "projects/my-way.png").
//   Une nouvelle image déposée dans src/assets/ est optimisée automatiquement
//   au prochain `npm run dev` ou `npm run build` ; son nom devient alors
//   accepté ici (TypeScript signale une faute de frappe).
// - Icônes : un des noms listés dans `IconName` ci-dessous.
// - Une section dont la liste est vide n'est pas affichée, et son lien
//   disparaît du menu.
// - Les commentaires « À COMPLÉTER » signalent une information manquante :
//   rien n'est inventé à la place.
// ─────────────────────────────────────────────────────────────────────────────

import type { ImageKey } from "@/generated/images";

export type IconName =
  | "server"
  | "code"
  | "shield"
  | "shield-check"
  | "globe"
  | "graduation-cap"
  | "award"
  | "bot"
  | "radio-tower"
  | "database"
  | "cloud"
  | "linkedin"
  | "github";

/** Domaines visés : servent à regrouper les compétences et étiqueter les projets. */
export type Domaine =
  | "Data & IA"
  | "Cloud / DevOps"
  | "Cybersécurité & réseaux"
  | "Développement logiciel";

export interface Site {
  /** Adresse publique du site, utilisée pour les liens de partage et le sitemap. */
  url: string;
  /** Titre de l'onglet et des aperçus de partage. */
  titre: string;
  /** Résumé affiché par les moteurs de recherche. */
  description: string;
}

export interface Profil {
  prenom: string;
  nom: string;
  salutation: string;
  /** Titre affiché sous le nom. */
  titre: string;
  /** Intitulé court du poste/statut (données structurées pour Google). */
  intitule: string;
  presentation: string;
  recherche: {
    type: string;
    duree: string;
    debut: string;
    domaines: string[];
    /** Phrase affichée en petit sous la présentation : place du stage dans le cursus. */
    precision: string;
  };
  localisation: { ville: string; pays: string; codePays: string };
  langues: { langue: string; niveau: string; code: string }[];
  email: string;
  telephone: { affiche: string; international: string };
  /** Chemin du CV dans public/ (ex. "/cv-aliou-thiam.pdf") ; vide = pas de bouton ni de lien vers le CV. */
  cv: string;
  photo: ImageKey;
  photoAlt: string;
}

export interface Lien {
  label: string;
  url: string;
  icone: IconName;
}

export interface GroupeCompetences {
  domaine: Domaine;
  icone: IconName;
  /** Une phrase qui relie ces compétences à des réalisations concrètes. */
  resume: string;
  /** Mots-clés, tels qu'ils apparaissent dans les offres de stage. */
  competences: string[];
}

export interface Experience {
  /** Identifiant unique et stable (lu par /profil.json) : ne pas le modifier. */
  id: string;
  poste: string;
  entreprise: string;
  periode: string;
  missions: string[];
  icone: IconName;
}

export interface Formation {
  /** Identifiant unique et stable (lu par /profil.json) : ne pas le modifier. */
  id: string;
  diplome: string;
  option?: string;
  etablissement: string;
  periode: string;
  /** Ex. « En cours (4e année) », « Mention Bien ». */
  details?: string;
}

export interface LienProjet {
  type: "demo" | "site" | "code";
  /** Texte visible du bouton. */
  label: string;
  url: string;
}

export interface Projet {
  /** Identifiant unique et stable (lu par /profil.json) : ne pas le modifier. */
  id: string;
  titre: string;
  domaines: Domaine[];
  /** Résumé affiché sur la carte, 160 caractères maximum (3 lignes). Le
   *  détail (contexte, rôle, résultat…) s'ouvre dans une fenêtre. */
  resume: string;
  contexte?: string;
  role?: string;
  technologies: string[];
  /** Une phrase, ou une liste de points (affichée en liste à puces). */
  resultat?: string | string[];
  /** Résumé libre, pour un projet sans contexte/rôle/résultat détaillés. */
  description?: string;
  image?: ImageKey;
  /** Texte alternatif de l'image ; par défaut « Aperçu du projet … ». */
  imageAlt?: string;
  /** Aucun lien = aucun bouton. */
  liens?: LienProjet[];
  /** Mention affichée à la place des liens, ex. code non public. */
  note?: string;
}

/** Ancre stable de la carte d'un projet (« projet-my-way »), lien #projet-<id>. */
export const ancreProjet = (id: string) => `projet-${id}`;

export interface Distinction {
  /** Identifiant unique et stable (lu par /profil.json) : ne pas le modifier. */
  id: string;
  /** « prix » : récompense obtenue ; « événement » : participation. */
  type: "prix" | "événement";
  titre: string;
  date: string;
  lieu?: string;
  description?: string;
  icone: IconName;
}

/** Titres des sections et libellés du menu. */
export const sections = {
  accueil: { menu: "Accueil" },
  competences: { menu: "Compétences", titre: "Compétences" },
  experiences: { menu: "Expériences", titre: "Expériences" },
  formation: { menu: "Formation", titre: "Formation" },
  projets: { menu: "Projets", titre: "Mes Projets" },
  distinctions: { menu: "Distinctions", titre: "Distinctions et événements" },
};

export const site: Site = {
  url: "https://aliou-thiam.info",
  titre: "Aliou Thiam | Élève-ingénieur Systèmes d'Information et Données",
  description:
    "Élève-ingénieur SID à Polytech Diamniadio – UAM, en recherche d'un stage de fin d'études de 6 mois dès février-mars 2027 : Data & IA, Cloud / DevOps, cybersécurité, développement.",
};

export const profil: Profil = {
  prenom: "Aliou",
  nom: "Thiam",
  salutation: "Bonjour,",
  titre:
    "Élève-ingénieur en 4e année – Informatique, option Systèmes d'Information et Données (SID), Polytech Diamniadio – UAM",
  intitule: "Élève-ingénieur en informatique, option Systèmes d'Information et Données",
  presentation:
    "Je travaille sur toute la chaîne : données et IA, développement, déploiement cloud et sécurité. Je recherche un stage de fin d'études de 6 mois, à partir de février-mars 2027, dans l'un de ces domaines.",
  recherche: {
    type: "Stage de fin d'études",
    duree: "6 mois",
    debut: "février-mars 2027",
    domaines: ["Data & IA", "Cloud / DevOps", "Cybersécurité", "Développement logiciel"],
    precision:
      "Ma 4e année se termine en février-mars 2027 : le stage a lieu pendant le premier semestre de ma 5e et dernière année.",
  },
  // Source : CV (avril 2026).
  localisation: { ville: "Diamniadio", pays: "Sénégal", codePays: "SN" },
  // Source : CV (avril 2026).
  langues: [
    { langue: "Français", niveau: "très bon niveau", code: "fr" },
    { langue: "Anglais", niveau: "bon niveau", code: "en" },
    { langue: "Wolof", niveau: "langue maternelle", code: "wo" },
  ],
  email: "thiam.aliou@uam.edu.sn",
  telephone: { affiche: "+221 70 867 67 63", international: "+221708676763" },
  cv: "", // À COMPLÉTER : remettre le CV à jour, le déposer dans public/ et indiquer son chemin ici.
  photo: "img.jpeg",
  photoAlt: "Portrait d'Aliou Thiam",
};

export const liens: Lien[] = [
  { label: "GitHub", url: "https://github.com/thaliou", icone: "github" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/aliou-thiam-223570319", icone: "linkedin" },
];

// Chaque compétence listée ici s'appuie sur un projet, une expérience ou le CV.
export const competences: GroupeCompetences[] = [
  {
    domaine: "Data & IA",
    icone: "database",
    resume:
      "Classification d'images par deep learning (SorghoScan : jeu de données constitué en binôme, 95,9 % d'accuracy, application Streamlit en ligne), assistant IA d'aide à la décision sur données fictives (BaliseIA : contrôle qualité des données, agent Copilot Studio), option Systèmes d'Information et Données.",
    competences: [
      "Python",
      "pandas",
      "scikit-learn",
      "TensorFlow / Keras",
      "Deep learning (classification d'images)",
      "Agents IA (Copilot Studio)",
      "API de modèles de langage (Gemini)",
      "Préparation et contrôle qualité des données",
      "Streamlit",
      "Apache Spark / PySpark",
      "Parquet",
      "SQL",
      "SQL Server",
      "MySQL",
      "MongoDB (NoSQL)",
      "Modélisation de données (PowerAMC)",
      "Analyse des besoins",
      "Jupyter",
      "Anaconda",
      "Google Colab",
      // À COMPLÉTER : autres outils data/IA réellement pratiqués
      // (ex. Power BI…).
    ],
  },
  {
    domaine: "Cloud / DevOps",
    icone: "cloud",
    resume:
      "Chaîne GitOps complète sur Kubernetes (ArgoCD, Tekton, règles de conformité OPA Gatekeeper) ; calcul Spark sur un cluster AWS éphémère (EMR, S3, IAM, EC2) ; intégration continue GitHub Actions et déploiement Docker Compose des microservices de My Way.",
    competences: [
      "Kubernetes",
      "GitOps",
      "ArgoCD",
      "CI/CD",
      "Tekton",
      "OPA Gatekeeper (policy as code)",
      "AWS (EMR, S3, IAM, EC2)",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Git / GitHub",
      "Linux",
      "WSL2",
      "Virtualisation (VirtualBox, VMware)",
      // À COMPLÉTER : autre cloud public (Azure, GCP), Terraform…
      // seulement s'ils ont été pratiqués.
    ],
  },
  {
    domaine: "Cybersécurité & réseaux",
    icone: "shield-check",
    resume:
      "Infrastructure Linux multi-serveurs sécurisée (PKI, LDAP, Kerberos, 802.1X, supervision Zabbix) et déploiement d'un réseau 5G autonome (cœur 5G, RAN, UE virtuels).",
    competences: [
      "Sécurité réseau",
      "PKI / certificats TLS",
      "LDAP",
      "Kerberos",
      "802.1X",
      "Supervision (Zabbix, SNMP)",
      "Administration Linux (DNS, DHCP, messagerie, partage de fichiers)",
      "SSH, FTPS, TLS",
      "VPN IPsec",
      "Wireshark",
      "GNS3",
      "Packet Tracer",
      "5G (cœur de réseau, RAN gNodeB, UE virtuels)",
    ],
  },
  {
    domaine: "Développement logiciel",
    icone: "code",
    resume:
      "Plateforme multi-sites en microservices Spring Boot avec tests automatisés (My Way), plateforme MERN développée de bout en bout pendant le stage de fin de Licence, et outils internes en entreprise.",
    competences: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "MERN",
      "Java",
      "Spring Boot",
      "Microservices",
      "PostgreSQL",
      "API REST",
      "JWT",
      "Tests automatisés",
      "Python",
      "PHP",
      "Bash",
      "HTML / CSS",
      "Tailwind CSS",
      "Documentation technique",
    ],
  },
];

// Preuves de chaque compétence : ids (ceux de /profil.json) des projets et
// expériences où elle a été utilisée. Les libellés sont exactement ceux de
// `competences` ci-dessus. Une compétence absente d'ici n'a pas de preuve : elle
// reste affichée, mais ProfilMatch ne la tient pas pour prouvée.
// Non affiché sur le site ; publié dans /profil.json. Le build échoue si un
// libellé ou un id n'existe pas.
export const preuvesCompetences: Record<string, string[]> = {
  // Data & IA
  Python: ["projet:sorghoscan", "projet:baliseia", "projet:emr"],
  pandas: ["projet:sorghoscan", "projet:baliseia"],
  "scikit-learn": ["projet:sorghoscan"],
  "TensorFlow / Keras": ["projet:sorghoscan"],
  "Deep learning (classification d'images)": ["projet:sorghoscan"],
  "Agents IA (Copilot Studio)": ["projet:baliseia"],
  "API de modèles de langage (Gemini)": ["projet:profilmatch"],
  "Préparation et contrôle qualité des données": ["projet:sorghoscan", "projet:baliseia"],
  Streamlit: ["projet:sorghoscan"],
  "Apache Spark / PySpark": ["projet:emr"],
  Parquet: ["projet:emr"],
  SQL: ["projet:smarttech"],
  MySQL: ["projet:smarttech"],
  "MongoDB (NoSQL)": ["projet:voyages-uam", "exp:stage-uam"],
  "Modélisation de données (PowerAMC)": ["projet:voyages-uam", "exp:stage-uam"],
  "Analyse des besoins": ["projet:voyages-uam", "exp:stage-uam"],
  "Google Colab": ["projet:sorghoscan"],

  // Cloud / DevOps
  Kubernetes: ["projet:gitops"],
  GitOps: ["projet:gitops"],
  ArgoCD: ["projet:gitops"],
  "CI/CD": ["projet:gitops"],
  Tekton: ["projet:gitops"],
  "OPA Gatekeeper (policy as code)": ["projet:gitops"],
  "AWS (EMR, S3, IAM, EC2)": ["projet:emr"],
  Docker: ["projet:my-way", "projet:smarttech"],
  "Docker Compose": ["projet:my-way"],
  "GitHub Actions": ["projet:my-way", "projet:profilmatch"],
  "Git / GitHub": ["projet:gitops", "projet:my-way"],
  Linux: ["projet:reseau", "projet:smarttech"],
  WSL2: ["projet:gitops"],
  "Virtualisation (VirtualBox, VMware)": ["projet:smarttech"],

  // Cybersécurité & réseaux
  "Sécurité réseau": ["projet:reseau", "projet:smarttech"],
  "PKI / certificats TLS": ["projet:reseau"],
  LDAP: ["projet:reseau", "projet:smarttech"],
  Kerberos: ["projet:reseau", "projet:smarttech"],
  "802.1X": ["projet:reseau"],
  "Supervision (Zabbix, SNMP)": ["projet:reseau"],
  "Administration Linux (DNS, DHCP, messagerie, partage de fichiers)": ["projet:reseau", "projet:smarttech"],
  "SSH, FTPS, TLS": ["projet:reseau", "projet:smarttech"],
  GNS3: ["projet:smarttech"],
  "5G (cœur de réseau, RAN gNodeB, UE virtuels)": ["projet:my-way"],

  // Développement logiciel
  JavaScript: ["projet:baliseia", "projet:voyages-uam", "exp:stage-uam", "projet:typing-game"],
  TypeScript: ["projet:my-way", "projet:profilmatch"],
  React: ["projet:my-way", "projet:profilmatch", "projet:voyages-uam", "exp:stage-uam"],
  "Next.js": ["projet:profilmatch"],
  "Node.js": ["projet:voyages-uam", "exp:stage-uam"],
  Express: ["projet:voyages-uam", "exp:stage-uam"],
  MongoDB: ["projet:voyages-uam", "exp:stage-uam"],
  MERN: ["projet:voyages-uam", "exp:stage-uam"],
  Java: ["projet:my-way"],
  "Spring Boot": ["projet:my-way"],
  Microservices: ["projet:my-way"],
  PostgreSQL: ["projet:my-way"],
  "API REST": ["projet:my-way"],
  JWT: ["projet:my-way"],
  "Tests automatisés": ["projet:my-way", "projet:profilmatch"],
  PHP: ["projet:smarttech"],
  "HTML / CSS": ["projet:baliseia", "projet:typing-game"],
  "Tailwind CSS": ["projet:profilmatch"],
  "Documentation technique": ["projet:emr", "projet:gitops", "projet:voyages-uam", "exp:stage-uam"],

  // Sans preuve (restent affichées) : VPN IPsec, Wireshark, Packet Tracer,
  // SQL Server, Bash, Jupyter, Anaconda.
};

export const experiences: Experience[] = [
  {
    id: "interprest",
    poste: "Stagiaire technicien informatique & développeur",
    entreprise: "Interprest SARL",
    periode: "Mars 2026 – mai 2026",
    missions: [
      "Maintenance du parc informatique.",
      "Support utilisateurs.",
      "Supervision du réseau.",
      "Développement d'outils internes pour optimiser les processus métiers.",
    ],
    icone: "server",
  },
  {
    id: "stage-uam",
    poste: "Stage de fin de Licence – Développeur logiciel",
    entreprise: "UAM",
    periode: "Décembre 2025 – février 2026",
    missions: [
      "Plateforme MERN de gestion des voyages d'études des enseignants-chercheurs.",
      "Circuit de validation multi-rôles : enseignant, commission, comptabilité, rectorat, admin.",
      "Analyse des besoins et modélisation de la base de données (PowerAMC).",
      "Développement de bout en bout et documentation technique.",
    ],
    icone: "code",
  },
];

export const formation: Formation[] = [
  {
    id: "ingenieur",
    diplome: "Cycle ingénieur en Informatique",
    option: "Systèmes d'Information et Données (SID)",
    etablissement: "Polytech Diamniadio – UAM",
    periode: "Juin 2026 – 2028",
    details: "En cours (4e année), fin prévue au premier semestre 2028",
  },
  {
    id: "licence",
    diplome: "Licence en Systèmes Électroniques, Informatiques et de Télécommunications (SEIT)",
    option: "Ingénierie Informatique",
    etablissement: "Polytech Diamniadio – UAM",
    periode: "Avril 2023 – mai 2026",
    details: "Mention Bien",
  },
];

// Projets, du plus marquant au plus ancien. Pour ajouter un projet (par exemple
// en Data & IA), copier ce modèle en tête de liste :
//
// {
//   id: "mon-projet",                          // unique, ne plus le changer
//   titre: "Nom du projet",
//   domaines: ["Data & IA"],
//   resume: "Ce que fait le projet et son résultat, en 160 caractères maximum.",
//   contexte: "Cadre du projet (cours, stage, hackathon…) et date.",
//   role: "Ce que j'ai fait personnellement.",
//   technologies: ["Python", "…"],
//   resultat: "Un résultat concret et vérifiable.",
//   image: "projects/mon-projet.png",          // facultatif
//   liens: [{ type: "code", label: "GitHub", url: "https://github.com/…" }],
// },
export const projets: Projet[] = [
  {
    id: "my-way",
    titre: "My Way – Guide de campus par QR code, sur réseau 5G ou web",
    domaines: ["Développement logiciel", "Cybersécurité & réseaux", "Cloud / DevOps"],
    resume:
      "Guide de campus par QR code, sans GPS : plus court chemin, microservices et réseau 5G. 1er prix d'un hackathon.",
    contexte:
      "Né au Urban Digital Services Hackathon (DIGITAfrica Summer School, octobre 2026), puis poursuivi. Un nouvel arrivant scanne un QR code, touche sa destination et voit le plus court chemin sur le plan du campus, avec la distance, le temps de marche et la photo du bâtiment, sans GPS.",
    role:
      "Au hackathon : partie technique en équipe et présentation technique devant le jury. Depuis : développement de la plateforme multi-sites en microservices.",
    technologies: [
      "React",
      "TypeScript",
      "Leaflet",
      "Java",
      "Spring Boot",
      "Spring Cloud Gateway",
      "JWT",
      "PostgreSQL",
      "Docker Compose",
      "GitHub Actions",
      "Playwright",
      "Testcontainers",
      "Cœur 5G OpenAirInterface",
    ],
    resultat: [
      "1er prix du hackathon.",
      "Plateforme de 3 services Spring Boot qui gère plusieurs campus (EPT et UAM), avec calcul du plus court chemin et option de trajet accessible.",
      "Outil d'administration sans code : plan, lieux, allées, versions publiées, rôles et journal.",
      "Intégration continue : tests des services, du frontend et de bout en bout, scan des secrets sur tout l'historique Git.",
      "Trois déploiements : microservices, réseau 5G, ou version statique hors ligne.",
    ],
    image: "projects/my-way.png",
    imageAlt: "Éditeur d'allées de My Way sur le plan de l'EPT",
    liens: [{ type: "code", label: "GitHub", url: "https://github.com/thaliou/campus-guide-5g" }],
  },
  {
    id: "profilmatch",
    titre: "ProfilMatch – Assistant IA de comparaison à une offre",
    domaines: ["Data & IA", "Développement logiciel"],
    resume:
      "Compare mon profil à une offre de stage, exigence par exigence, avec un lien vers chaque preuve.",
    contexte: "Projet personnel (décembre 2026).",
    role: "Cadrage, choix, tests et validation ; code écrit avec l'aide d'un assistant IA.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "API Gemini",
      "zod",
      "Vitest",
      "GitHub Actions",
    ],
    resultat: [
      "Le modèle cite, le serveur vérifie chaque preuve.",
      "12 cas sur 12 réussis lors d'un contrôle sur des cas inédits (petit jeu).",
    ],
    // Pas d'image pour l'instant ; pas de démo : l'application n'est pas encore en ligne.
    liens: [{ type: "code", label: "GitHub", url: "https://github.com/thaliou/profilmatch" }],
  },
  {
    id: "sorghoscan",
    titre: "SorghoScan – Reconnaissance des ravageurs du sorgho par l'image",
    domaines: ["Data & IA"],
    resume:
      "Reconnaît le ravageur du sorgho à partir d'une photo. 95,9 % d'accuracy sur 97 images de test, application en ligne.",
    contexte:
      "Projet du cours Principes et Techniques de Data Science, en binôme (UAM, décembre 2026). À partir de la photo d'une feuille ou d'une tige abîmée, le modèle propose le ravageur responsable. Aucun jeu d'images public adapté n'existait, à part pour les pucerons : nous avons constitué le nôtre.",
    role:
      "Collecte et tri d'une partie des images, contrôle de l'accord entre annotateurs (kappa de 0,92), entraînement et évaluation des modèles, mise en ligne de l'application.",
    technologies: [
      "Python",
      "TensorFlow / Keras",
      "EfficientNet",
      "Transfer learning",
      "scikit-learn",
      "pandas",
      "Streamlit",
      "Google Colab",
    ],
    resultat:
      "95,9 % d'accuracy et F1 macro de 0,945 sur 97 images de test, pour 4 classes (pucerons, chenille légionnaire, foreurs de tige, plante saine). Limites mesurées et documentées : 91,7 % sur les seules photos du web, et peu d'images pour deux classes.",
    // Capture de l'application uniquement : ne publier aucune photo du jeu de
    // données (licences souvent inconnues).
    image: "projects/sorghoscan.png",
    imageAlt: "Page d'accueil de l'application SorghoScan",
    liens: [
      { type: "demo", label: "Démo", url: "https://sorghoscan.streamlit.app/" },
      {
        type: "site",
        label: "Rapport (PDF)",
        url: "https://github.com/thaliou/ravageurs-sorgho/blob/main/docs/Rapport_Ravageurs_Sorgho.pdf",
      },
      { type: "code", label: "GitHub – projet", url: "https://github.com/thaliou/ravageurs-sorgho" },
      { type: "code", label: "GitHub – application", url: "https://github.com/thaliou/sorghoscan" },
    ],
  },
  {
    id: "baliseia",
    titre: "BaliseIA – Assistant IA pour la maintenance du balisage aéroportuaire",
    domaines: ["Data & IA"],
    resume:
      "Priorise la maintenance de 30 équipements aéroportuaires et propose des actions qu'un expert valide. Données fictives.",
    contexte:
      "Innovation Days ATSA–ASECNA 2026, AI Agents Challenge (ERNAM Dakar), thématique « Maintenance du balisage », groupe G4 de l'UAM (novembre 2026). À partir d'un fichier brut d'incidents et d'interventions sur 30 équipements de balisage (Dakar, Niamey, Abidjan), l'outil priorise les équipements à traiter, propose des recommandations et laisse la décision finale à l'expert métier. Données fictives fournies par les organisateurs.",
    role:
      "Travail d'équipe sur l'ensemble du projet ; j'ai porté plus particulièrement la conception et le développement de l'outil (préparation des données, tableau de bord) et l'intégration de l'agent IA.",
    technologies: [
      "Python",
      "pandas",
      "Microsoft Copilot Studio",
      "Bot Framework Web Chat / Direct Line",
      "JavaScript",
      "HTML/CSS",
      "SVG",
    ],
    resultat: [
      "Nettoyage et calcul automatisés : 180 incidents uniques, 152 pannes, MTTR, score de priorité pondéré (pannes, criticité, durée, ancienneté), détection de 63 anomalies (doublons, durées manquantes ou négatives, incohérences).",
      "30 contrôles bloquants : le script s'arrête si un chiffre diffère de la référence, ce qui garantit la cohérence entre le tableau de bord et l'agent IA.",
      "Tableau de bord en 7 pages, filtrable par site, avec 14 recommandations à valider ou rejeter, génération d'ordres de travail et de rapports PDF.",
      "Aucune action automatique : chaque recommandation est validée par un humain.",
    ],
    // Capture du tableau de bord recadrée sans le logo ni la barre latérale :
    // aucun logo ni charte graphique de l'ASECNA sur le portfolio.
    image: "projects/baliseia.png",
    imageAlt: "Page d'accueil du tableau de bord BaliseIA",
    liens: [{ type: "code", label: "GitHub", url: "https://github.com/thaliou/baliseIA" }],
  },
  {
    id: "emr",
    titre: "Spark sur Amazon EMR – Calcul distribué sur un cluster éphémère",
    domaines: ["Data & IA", "Cloud / DevOps"],
    resume:
      "100 000 transactions traitées par un cluster AWS de 3 machines, supprimé après 50 minutes.",
    contexte:
      "Module Big Data (UAM, décembre 2026). Créer un cluster Amazon EMR, calculer avec Spark le chiffre d'affaires par pays de 100 000 transactions stockées dans S3, puis tout supprimer. Jeu de données fourni par l'enseignant.",
    role:
      "Projet individuel : script PySpark, rôles IAM, réseau et accès SSH, création du cluster, vérification du résultat, suppression et documentation.",
    technologies: ["Amazon EMR", "Apache Spark", "PySpark", "YARN", "Amazon S3", "IAM", "EC2", "Parquet"],
    resultat: [
      "Cluster de 3 machines (1 primaire, 2 Core) : 100 000 lignes traitées, résultat écrit en Parquet dans S3 et contrôlé par un second script.",
      "Aucune clé AWS copiée sur le cluster : accès par deux rôles IAM distincts, SSH limité à une seule adresse IP.",
      "Coût maîtrisé : cluster supprimé après 50 minutes, moins d'un dollar estimé.",
      "Site de documentation étape par étape, avec les erreurs rencontrées.",
    ],
    // Schéma d'architecture du dépôt emr-site, mis en 16:9 par ajout de blanc
    // en haut et en bas (rien n'est coupé).
    image: "projects/emr.png",
    imageAlt: "Architecture du projet : S3, cluster EMR et accès SSH",
    liens: [
      { type: "site", label: "Documentation", url: "https://emr.aliou-thiam.info" },
      { type: "code", label: "GitHub", url: "https://github.com/thaliou/emr-spark" },
    ],
  },
  {
    id: "gitops",
    titre: "Projet GitOps – Chaîne CI/CD sur Kubernetes",
    domaines: ["Cloud / DevOps"],
    resume:
      "Déploiement automatique sur Kubernetes depuis Git, avec des règles de conformité appliquées au cluster.",
    contexte: "UE Intégration continue et déploiement continu (UAM, décembre 2026).",
    role: "Conception et réalisation complètes, puis documentation de chaque étape.",
    technologies: ["Kubernetes", "ArgoCD", "Tekton", "OPA Gatekeeper", "WSL2"],
    resultat:
      "Déploiement automatique depuis Git, avec des règles de conformité appliquées au cluster ; site de documentation en ligne.",
    image: "projects/gitops.png",
    imageAlt: "Schéma de la chaîne GitOps : code, Tekton, dépôt Git, ArgoCD, Gatekeeper et Kubernetes",
    liens: [
      { type: "site", label: "Documentation", url: "https://gitops.aliou-thiam.info" },
      { type: "code", label: "GitHub – gitops-app", url: "https://github.com/thaliou/gitops-app" },
      { type: "code", label: "GitHub – gitops-env", url: "https://github.com/thaliou/gitops-env" },
    ],
  },
  {
    id: "reseau",
    titre: "Infrastructure réseau sécurisée",
    domaines: ["Cybersécurité & réseaux"],
    resume:
      "Services Linux avec authentification centralisée, PKI interne et supervision avec alertes.",
    contexte: "Projet Services réseaux & sécurité, Polytech Diamniadio (juillet 2026).",
    role: "Déploiement et sécurisation de l'infrastructure.",
    technologies: [
      "Linux multi-serveurs",
      "DNS",
      "DHCP",
      "Messagerie",
      "Partage de fichiers",
      "PKI interne",
      "LDAP",
      "Kerberos",
      "802.1X",
      "Zabbix / SNMP",
    ],
    resultat: "Authentification centralisée et supervision avec alertes automatiques.",
    image: "projects/projet1.png",
    liens: [
      // À COMPLÉTER : ajouter le site statique quand il sera en ligne.
    ],
  },
  {
    id: "smarttech",
    titre: "Réseau d'entreprise segmenté – SMARTTECH",
    domaines: ["Cybersécurité & réseaux"],
    resume:
      "Réseau d'une entreprise fictive, simulé sous GNS3 : pare-feu, DMZ, zone invités, authentification centralisée et téléphonie IP.",
    contexte: "Projet de fin de module de Licence 3, à trois (juin 2025).",
    role:
      "Travail mené à trois sur l'ensemble du projet : choix techniques et mise en place décidés et réalisés en commun.",
    technologies: [
      "GNS3",
      "VMware",
      "Docker",
      "nftables",
      "LDAP",
      "Kerberos",
      "FreeRADIUS",
      "Asterisk",
      "Nextcloud",
      "Samba",
      "Nginx",
      "Squid",
      "MariaDB",
    ],
    resultat: "Réseau segmenté en zones, avec accès Wi-Fi et services reliés à une authentification centralisée.",
    // Pas d'image : la vignette du domaine s'affiche.
    liens: [{ type: "code", label: "GitHub", url: "https://github.com/thaliou/projet-reseau-securise" }],
    note: "Le dépôt contient aussi des TP de services Linux (2024-2025) : SSH, FTPS, DNS, DHCP et une application web PHP / MySQL.",
  },
  {
    id: "voyages-uam",
    titre: "Plateforme de gestion des voyages d'études – UAM",
    domaines: ["Développement logiciel"],
    resume:
      "Gestion des voyages d'études des enseignants-chercheurs, avec un circuit de validation à 5 rôles.",
    contexte: "Stage de fin de Licence à l'UAM (décembre 2025 – février 2026).",
    role:
      "Analyse des besoins, modélisation de la base de données, développement de bout en bout et documentation technique.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "PowerAMC"],
    resultat:
      "Circuit de validation multi-rôles (enseignant, commission, comptabilité, rectorat, admin) pour les candidatures des enseignants-chercheurs.",
    // À COMPLÉTER : vraie capture d'écran (l'ancienne image, générée avec de faux
    // chiffres, a été retirée) ; en attendant, une vignette du domaine s'affiche.
    note: "Code non public (propriété de l'UAM)",
  },
  {
    id: "typing-game",
    titre: "Typing Game Athiam",
    domaines: ["Développement logiciel"],
    resume:
      "Jeu de dactylographie en JavaScript pour gagner en vitesse et en précision.",
    description:
      "Un jeu de dactylographie interactif conçu pour améliorer la vitesse et la précision de frappe. Développé avec une logique pure en JavaScript pour une performance optimale.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    image: "projects/image.png",
    liens: [
      { type: "demo", label: "Démo", url: "https://typing-game.aliou-thiam.info" },
      { type: "code", label: "GitHub", url: "https://github.com/thaliou/typing-game" },
    ],
    // À COMPLÉTER : contexte, rôle et résultat concret.
  },
];

export const distinctions: Distinction[] = [
  {
    id: "hackathon",
    type: "prix",
    titre: "1er prix – Urban Digital Services Hackathon",
    date: "Octobre 2026",
    description:
      "Équipe « My Way » : application d'orientation sur campus servie par un réseau 5G autonome ; j'ai porté la partie technique.",
    icone: "award",
  },
  {
    id: "digitafrica",
    type: "événement",
    titre: "DIGITAfrica Summer School – déploiement 5G",
    date: "Octobre 2026",
    description: "Cœur 5G, RAN (gNodeB), UE virtuels sous Linux.",
    icone: "radio-tower",
  },
  {
    id: "innovation-days",
    type: "événement",
    titre: "Innovation Days ATSA–ASECNA 2026 – AI Agents Challenge",
    date: "Novembre 2026",
    lieu: "ERNAM Dakar",
    description: "Conception de BaliseIA, assistant IA de maintenance du balisage (voir le projet).",
    icone: "bot",
  },
];
