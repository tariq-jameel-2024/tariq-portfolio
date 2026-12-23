import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Calculator,
  CodeXml,
  Download,
  Github,
  GraduationCap,
  Languages,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Newspaper,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";

// Renders the same Lucide icons the original page loaded from the UMD bundle,
// addressed by their original data-lucide names.
const ICONS: Record<string, ComponentType<LucideProps>> = {
  "arrow-right": ArrowRight,
  "arrow-up": ArrowUp,
  "arrow-up-right": ArrowUpRight,
  "badge-check": BadgeCheck,
  briefcase: Briefcase,
  calculator: Calculator,
  "code-xml": CodeXml,
  download: Download,
  github: Github,
  "graduation-cap": GraduationCap,
  languages: Languages,
  layers: Layers,
  linkedin: Linkedin,
  mail: Mail,
  "map-pin": MapPin,
  menu: Menu,
  moon: Moon,
  newspaper: Newspaper,
  send: Send,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  sun: Sun,
  terminal: Terminal,
  x: X,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = ICONS[name];
  if (!Component) return null;
  return <Component {...props} />;
}
