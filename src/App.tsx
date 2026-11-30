import { useState } from "react";
import { Layers, CheckCircle2, X } from "lucide-react";
import { GithubIcon } from "./assets/BrandIcons";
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
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${
              darkMode
                ? "bg-[#18181B] border-zinc-700 text-zinc-50"
                : "bg-white border-slate-200 text-slate-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-800">
              <div>
                <span className="text-xs font-mono text-sky-400 uppercase tracking-wider">
                  Architecture & Technical Deep-Dive
                </span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-emerald-400 mt-0.5">
                  {selectedProject.role} • {selectedProject.duration}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className={`p-2 rounded-lg border ${theme.subtleBg} hover:border-sky-400`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Overview
                </h4>
                <p className={`text-sm leading-relaxed ${theme.mutedText}`}>
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
                  Frontend & System Architecture Decisions
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.architectureNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${theme.subtleBg}`}
                    >
                      <Layers className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                  Key Responsibilities & Delivered Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={theme.mutedText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((t) => (
                    <span
                      key={t}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono border ${theme.badge}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold border ${theme.subtleBg}`}
                >
                  <GithubIcon className="w-4 h-4" />
                  View Repository
                </a>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-xl text-xs font-mono font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
