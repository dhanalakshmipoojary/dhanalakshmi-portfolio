import type { Dispatch, SetStateAction } from "react";

export interface NavbarProps {
  handleDownloadResume: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
  darkMode: boolean;
  toggleTheme: () => void;
  theme: ThemeTokens;
  scrollToSection: (id: string) => void;
  activeSection: string;
  scrollProgress: number;
}
// --- TYPES & INTERFACES ---
export interface ThemeTokens {
  bg: string;
  navBg: string;
  card: string;
  cardStatic: string;
  mutedText: string;
  subtleBg: string;
  badge: string;
  input: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Enterprise Portals" | "Performance & Design Systems";
  featured: boolean;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
  challenges: string[];
  architectureNotes: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  browserLabel?: string;
}

export type SkillIconName =
  | "code"
  | "layers"
  | "globe"
  | "shield"
  | "terminal"
  | "cpu";

export interface SkillCategory {
  title: string;
  iconName: SkillIconName;
  accentColor: string;
  featured?: boolean;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  projectHighlight: string;
  duration: string;
  location: string;
  achievements: string[];
  technologies: string[];
}

export interface NavbarProps {
  handleDownloadResume: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
  darkMode: boolean;
  toggleTheme: () => void;
  theme: ThemeTokens;
  scrollToSection: (id: string) => void;
  activeSection: string;
}

export interface NavLinks {
  id: string;
  label: string;
}

export interface FooterProps {
  scrollToSection: (id: string) => void;
}

export interface HeroSectionProps {
  theme: ThemeTokens;
  scrollToSection: (id: string) => void;
  handleDownloadResume: () => void;
  heroMounted: boolean;
  darkMode: boolean;
}

export interface ReusableProps {
  theme: ThemeTokens;
}

export interface ContactSectionProps {
  theme: ThemeTokens;
  showToast: (msg: string) => void;
  handleDownloadResume: () => void;
  prefilledSubject?: string;
}

export interface ProjectsSectionProps {
  theme: ThemeTokens;
  setSelectedProject: Dispatch<SetStateAction<Project | null>>;
  darkMode: boolean;
}

export interface SelectedProjectProps {
  theme: ThemeTokens;
  selectedProject: Project | null;
  setSelectedProject: Dispatch<SetStateAction<Project | null>>;
  darkMode: boolean;
}

export interface SkillSectionProps {
  theme: ThemeTokens;
  darkMode: boolean;
}

export interface ServiceSectionProps {
  theme: ThemeTokens;
  onSelectService: (serviceTitle: string) => void;
}
