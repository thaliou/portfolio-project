import {
  Award,
  Bot,
  Cloud,
  Code,
  Database,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  RadioTower,
  Server,
  Shield,
  ShieldCheck,
  type LucideIcon,
  type LucideProps,
} from "lucide-react"
import type { IconName } from "@/data"

// Correspondance entre les noms d'icônes utilisés dans data.ts et les icônes
// Lucide. Pour en ajouter une : l'importer ici et ajouter son nom à IconName.
const ICONES: Record<IconName, LucideIcon> = {
  server: Server,
  code: Code,
  shield: Shield,
  "shield-check": ShieldCheck,
  globe: Globe,
  "graduation-cap": GraduationCap,
  award: Award,
  bot: Bot,
  "radio-tower": RadioTower,
  database: Database,
  cloud: Cloud,
  linkedin: Linkedin,
  github: Github,
}

// Icônes purement décoratives : masquées aux lecteurs d'écran. Le texte
// accessible est porté par le lien ou le titre qui les accompagne.
const Icon = ({ name, ...props }: { name: IconName } & LucideProps) => {
  const Composant = ICONES[name]
  return <Composant aria-hidden="true" {...props} />
}

export default Icon
