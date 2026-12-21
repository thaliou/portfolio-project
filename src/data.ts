// ─────────────────────────────────────────────────────────────────────────────
// CONTENU DU PORTFOLIO
//
// Tout le texte, les liens et les images du site sont ici. Pour mettre le site
// à jour, modifie ce fichier uniquement : les composants s'adaptent seuls.
//
// - Images : chemin relatif à src/assets/ (ex. "projects/chatbot.png").
//   Une nouvelle image déposée dans src/assets/ est optimisée automatiquement
//   au prochain `npm run dev` ou `npm run build` ; son nom devient alors
//   accepté ici (TypeScript signale une faute de frappe).
// - Icônes : un des noms listés dans `IconName` ci-dessous.
// - Une section dont la liste est vide (formation, distinctions) n'est pas
//   affichée, et son lien disparaît du menu.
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
  | "linkedin"
  | "github";

export interface Site {
  /** Adresse publique du site, utilisée pour les liens de partage. */
  url: string;
  /** Titre de l'onglet et des aperçus de partage. */
  titre: string;
  /** Résumé affiché par les moteurs de recherche (150 à 160 caractères). */
  description: string;
}

export interface Profil {
  prenom: string;
  nom: string;
  salutation: string;
  /** Chaque élément est affiché sur sa propre ligne. */
  accroche: string[];
  email: string;
  telephone: { affiche: string; international: string };
  photo: ImageKey;
  photoAlt: string;
}

export interface Lien {
  label: string;
  url: string;
  icone: IconName;
}

export interface CarteAPropos {
  titre: string;
  description: string;
  icone: IconName;
}

export interface Competence {
  nom: string;
  image: ImageKey;
}

export interface Experience {
  poste: string;
  entreprise: string;
  periode: string;
  missions: string[];
  icone: IconName;
}

export interface Formation {
  diplome: string;
  etablissement: string;
  periode: string;
  description?: string;
}

export interface Projet {
  titre: string;
  description: string;
  technologies: string[];
  image: ImageKey;
  /** Lien vers la démo en ligne ; absent = « Démo indisponible ». */
  demo?: string;
  /** Lien vers le code source ; absent = « Code bientôt disponible ». */
  code?: string;
}

export interface Distinction {
  titre: string;
  organisme?: string;
  annee: string;
  description?: string;
}

/** Titres des sections et libellés du menu. */
export const sections = {
  accueil: { menu: "Accueil" },
  aPropos: { menu: "À propos", titre: "À propos" },
  experiences: { menu: "Mes expériences", titre: "Expériences" },
  formation: { menu: "Formation", titre: "Formation" },
  projets: { menu: "Mes projets", titre: "Mes Projets" },
  distinctions: { menu: "Distinctions", titre: "Distinctions" },
};

export const site: Site = {
  url: "https://aliou-thiam.info",
  titre: "Aliou Thiam | Portfolio",
  description:
    "Portfolio d'Aliou Thiam, élève-ingénieur en informatique : réseaux, sécurité et développement. Expériences, compétences et projets.",
};

export const profil: Profil = {
  prenom: "Aliou",
  nom: "Thiam",
  salutation: "Bonjour ,",
  accroche: [
    "Élève-Ingénieur en Informatique | Stagiaire Technicien & Développeur",
    "Actuellement chez Interprest SARL, je mobilise mes compétences",
    "en réseaux, sécurité et développement pour bâtir des solutions robustes.",
    "Passionné par l'administration systèmes et les infrastructures sécurisées.",
  ],
  email: "thiam.aliou@uam.edu.sn",
  telephone: { affiche: "+221 70 867 67 63", international: "+221708676763" },
  photo: "img.jpeg",
  photoAlt: "Portrait d'Aliou Thiam",
};

export const liens: Lien[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/aliou-thiam-223570319", icone: "linkedin" },
  { label: "GitHub", url: "https://github.com/thaliou", icone: "github" },
];

export const aPropos: CarteAPropos[] = [
  {
    titre: "Administration & Sécurité Réseau",
    description:
      "Déploiement de services (DNS, DHCP, Mail, Samba), GNS3, et sécurisation des infrastructures (SSH, FTPS, TLS).",
    icone: "server",
  },
  {
    titre: "Développement Logiciel",
    description:
      "Développement d'applications avec Java, Python, PHP (CRUD), Bash, et intégrations web modernes.",
    icone: "code",
  },
  {
    titre: "Modélisation & Bases de Données",
    description:
      "Analyse des besoins, modélisation avec PowerAMC, et gestion de bases de données SQL Server / MySQL.",
    icone: "shield-check",
  },
];

export const competences: Competence[] = [
  { nom: "HTML/CSS", image: "techno/html.png" },
  { nom: "JavaScript", image: "techno/js.png" },
  { nom: "React", image: "techno/react.png" },
  { nom: "Linux / SysAdmin", image: "techno/linux_sys_admin.jpg" },
  { nom: "Sécurité / Réseaux", image: "techno/securite_reseaux.jpg" },
  { nom: "Java / Python / Bash", image: "techno/java_python_bash.jpg" },
  { nom: "PHP / MySQL", image: "techno/php_mysql.jpg" },
  { nom: "PowerAMC / Modélisation", image: "techno/PowerAmc.png" },
  { nom: "GNS3 / Simulation", image: "techno/gns3.jpg" },
];

export const experiences: Experience[] = [
  {
    poste: "Stagiaire Technicien & Développeur",
    entreprise: "Interprest SARL",
    periode: "Mars 2025 - Présent",
    missions: [
      "Maintenance préventive et curative du parc informatique.",
      "Support et assistance technique aux utilisateurs.",
      "Administration des infrastructures réseaux.",
      "Développement de solutions logicielles internes.",
    ],
    icone: "server",
  },
  {
    poste: "Stagiaire Développeur (Fin de Licence)",
    entreprise: "Projet Académique",
    periode: "Décembre 2025 - Mars 2026",
    missions: [
      "Développement d'une plateforme de gestion des voyages d'études.",
      "Modélisation de base de données avec PowerAMC.",
      "Analyse des besoins fonctionnels et techniques.",
    ],
    icone: "globe",
  },
  {
    poste: "Projet Services Réseaux",
    entreprise: "Polytech Diamniadio / UAM",
    periode: "2023 - 2024",
    missions: [
      "Déploiement de services : Samba, DNS, DHCP, FTP, iRedMail, Asterisk.",
      "Développement d'un système web de gestion CRUD (PHP/MySQL).",
      "Sécurisation avancée : SSH par clés, FTPS, TLS, sauvegardes TFTP.",
    ],
    icone: "shield",
  },
];

// À compléter : la section s'affichera dès qu'il y aura au moins une entrée.
// Exemple :
// { diplome: "Licence en Informatique", etablissement: "UAM", periode: "2022 - 2025" },
export const formation: Formation[] = [];

export const projets: Projet[] = [
  {
    titre: "Infrastructure Réseau Sécurisée",
    description:
      "Mise en place d'une architecture complète avec services (Samba, DNS, DHCP, iRedMail, Asterisk). Inclut un système web de gestion (CRUD PHP/MySQL) et une sécurisation avancée (SSH par clés, FTPS, TLS, sauvegardes TFTP).",
    technologies: ["Linux/Debian", "Networking", "Security", "PHP/MySQL"],
    image: "projects/projet1.png",
    code: "https://github.com/thaliou/projet-reseau-securise",
  },
  {
    titre: "Assistant Chatbot SSD",
    description:
      "Développement d'un agent conversationnel intelligent. Logique personnalisée pour le traitement des requêtes et interface utilisateur moderne.",
    technologies: ["JavaScript", "React", "CSS"],
    image: "projects/chatbot.png",
    demo: "https://chatbot.aliou-thiam.info",
    code: "https://github.com/thaliou/chatbot-project-ssd",
  },
  {
    titre: "Typing Game Athiam",
    description:
      "Un jeu de dactylographie interactif conçu pour améliorer la vitesse et la précision de frappe. Développé avec une logique pure en JavaScript pour une performance optimale.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    image: "projects/image.png",
    demo: "https://typing-game.aliou-thiam.info",
    code: "https://github.com/thaliou/typing-game",
  },
  {
    titre: "Plateforme de Voyages",
    description:
      "Dashboard React pour la gestion des candidatures et des commissions de voyages universitaires. Interface intuitive et gestion des états.",
    technologies: ["React", "Dashboard", "UI/UX"],
    image: "projects/travel_platform.png",
  },
  {
    titre: "Projet VPN IPsec",
    description:
      "Simulation d'interconnexion site-à-site sécurisée avec GNS3. Configuration des tunnels et sécurisation des échanges de données.",
    technologies: ["GNS3", "Cisco", "Network"],
    image: "projects/vpn_ipsec.png",
  },
];

// À compléter : la section s'affichera dès qu'il y aura au moins une entrée.
// Exemple :
// { titre: "1er prix hackathon", organisme: "UAM", annee: "2024" },
export const distinctions: Distinction[] = [];
