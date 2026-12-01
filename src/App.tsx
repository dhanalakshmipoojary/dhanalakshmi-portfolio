import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Project } from "./types/portfolio";
import Navbar from "./components/layout/Navbar";
import SkillsSection from "./components/sections/SkillsSection";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/layout/Footer";
import SelectedProject from "./components/ui/SelectedProject";

// --- MAIN APPLICATION ---
export function App() {
  const { darkMode, toggleTheme, theme } = useTheme(true);
  const { activeSection, scrollToSection } = useActiveSection();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Trigger transient toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Download Resume handler
  const handleDownloadResume = () => {
    showToast("Downloading Dhanalakshmi_6+_Resume.pdf...");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans antialiased ${theme.bg}`}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-zinc-900 text-zinc-50 border border-sky-500/40 shadow-2xl shadow-sky-500/10 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* 1. STICKY GLASSMORPHISM NAVBAR */}
      <Navbar
        handleDownloadResume={handleDownloadResume}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        theme={theme}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 2. HERO / INTRODUCTION SECTION */}
        <HeroSection
          theme={theme}
          scrollToSection={scrollToSection}
          handleDownloadResume={handleDownloadResume}
        />

        {/* 3. ABOUT ME (BENTO GRID LAYOUT) */}
        <AboutSection theme={theme} />

        {/* 4. TECHNICAL SKILLS (3x2 GRID) */}
        <SkillsSection theme={theme} />

        {/* 5. PROJECTS / CASE STUDIES (MOST PROMINENT SECTION) */}
        <ProjectsSection
          theme={theme}
          setSelectedProject={setSelectedProject}
          darkMode={darkMode}
        />

        {/* 6. WORK EXPERIENCE (VERTICAL TIMELINE) */}
        <ExperienceSection theme={theme} />

        {/* 7. CONTACT SECTION (SPLIT LAYOUT) */}
        <ContactSection
          theme={theme}
          showToast={showToast}
          handleDownloadResume={handleDownloadResume}
        />
      </main>

      {/* FOOTER */}
      <Footer scrollToSection={scrollToSection} />

      {/* ARCHITECTURE & CASE STUDY MODAL */}
      <SelectedProject
        theme={theme}
        darkMode={darkMode}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
