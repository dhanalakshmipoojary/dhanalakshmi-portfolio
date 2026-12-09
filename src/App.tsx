import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Project } from "./types/portfolio";
import { profileData } from "./data/index";
import Navbar from "./components/layout/Navbar";
import SkillsSection from "./components/sections/SkillsSection";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ContactSection from "./components/sections/ContactSection";
import ServiceSection from "./components/sections/ServicesSection";
import Footer from "./components/layout/Footer";
import SelectedProject from "./components/ui/SelectedProject";
import MousePointerEffect from "./components/ui/MousePointerEffect";

// --- MAIN APPLICATION ---
export function App() {
  const { darkMode, toggleTheme, theme } = useTheme(true);
  const { activeSection, scrollProgress, scrollToSection } = useActiveSection();

  const [heroMounted, setHeroMounted] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string>("");

  const { resumePdfPath } = profileData;

  const handleSelectService = (serviceTitle: string) => {
    setPrefilledSubject(`Inquiry: ${serviceTitle}`);
    scrollToSection("contact");
  };

  // Trigger transient toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Trigger Hero entrance animation on mount
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setHeroMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Actual PDF Resume Download Handler
  const handleDownloadResume = async () => {
    try {
      const response = await fetch(resumePdfPath, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || contentType.includes("text/html")) {
        showToast(
          "Place Dhanalakshmi_6+_Resume.pdf in public/resume/ to enable PDF download.",
        );
        return;
      }

      const link = document.createElement("a");
      link.href = resumePdfPath;
      link.download = "Dhanalakshmi_Poojary_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Downloading Dhanalakshmi_Poojary_Resume.pdf...");
    } catch {
      showToast(
        "Unable to download resume. Please verify public/resume/Dhanalakshmi_6+_Resume.pdf.",
      );
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans antialiased ${theme.bg}`}
    >
      {/* Mouse Pointer Ambient Glow & Trailing Ring */}
      <MousePointerEffect darkMode={darkMode} />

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
        scrollProgress={scrollProgress}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 2. HERO / INTRODUCTION SECTION (TWO-COLUMN LAYOUT WITH PROFILE PHOTO) */}
        <HeroSection
          theme={theme}
          scrollToSection={scrollToSection}
          handleDownloadResume={handleDownloadResume}
          heroMounted={heroMounted}
          darkMode={darkMode}
        />

        {/* 3. ABOUT ME (BENTO GRID LAYOUT) */}
        <AboutSection theme={theme} />

        {/* 4. TECHNICAL SKILLS (3x2 GRID) */}
        <SkillsSection theme={theme} darkMode={darkMode} />

        {/* 5. PROJECTS / CASE STUDIES (MOST PROMINENT SECTION) */}
        <ProjectsSection
          theme={theme}
          setSelectedProject={setSelectedProject}
          darkMode={darkMode}
        />

        {/* 6. WORK EXPERIENCE (VERTICAL TIMELINE) */}
        <ExperienceSection theme={theme} />

        {/* 7. SERVICES / HOW I CAN HELP SECTION */}
        <ServiceSection theme={theme} onSelectService={handleSelectService} />

        {/* 8. CONTACT SECTION (SPLIT LAYOUT) */}
        <ContactSection
          theme={theme}
          showToast={showToast}
          handleDownloadResume={handleDownloadResume}
          prefilledSubject={prefilledSubject}
        />
      </main>

      {/* FOOTER */}
      <Footer scrollToSection={scrollToSection} />

      {/* ACCESSIBLE ARCHITECTURE & CASE STUDY MODAL */}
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
