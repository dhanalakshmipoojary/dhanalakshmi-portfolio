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
  category: 'Enterprise Portals' | 'Performance & Design Systems';
  featured: boolean;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
  architectureNotes: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockupType:
    | 'gblack-admin'
    | 'gblack-partner'
    | 'john-deere'
    | 'markys-rex'
    | 'igoalzero';
}

export type SkillIconName = 'code' | 'layers' | 'globe' | 'shield' | 'terminal' | 'cpu';

export interface SkillCategory {
  title: string;
  iconName: SkillIconName;
  accentColor: string;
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
    handleDownloadResume: any;
    mobileMenuOpen:boolean;
    setMobileMenuOpen:any;
    darkMode:boolean; 
    toggleTheme:()=>void; 
    theme:ThemeTokens;
    scrollToSection: any;
    activeSection:any;
}

export interface NavLinks {
    id: string;
    label: string;
}

export interface commonProps{
  theme:ThemeTokens;
  scrollToSection:any;
  handleDownloadResume:any;
}

export interface AboutProps{
  theme:ThemeTokens;
}

