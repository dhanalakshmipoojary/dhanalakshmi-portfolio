import { Download, Sun, Moon, X, Menu } from "lucide-react";
import type { NavbarProps, NavLinks } from "../../types/portfolio";

const navLinks: NavLinks[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: 'services', label: 'Services' },
  { id: "contact", label: "Contact" },
];

const Navbar = (props: NavbarProps) => {
  const {
    handleDownloadResume,
    mobileMenuOpen,
    setMobileMenuOpen,
    darkMode,
    toggleTheme,
    theme,
    scrollToSection,
    activeSection,
    scrollProgress
  } = props || {};

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${theme.navBg}`}
    >
      {/* Subtle Scroll Progress Indicator */}
      <div
        style={{ width: `${scrollProgress}%` }}
        className="h-[2px] bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 transition-[width] duration-150 ease-out"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2.5 group text-left focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-400 to-emerald-500 p-[1px]">
            <div
              className={`w-full h-full rounded-[7px] flex items-center justify-center font-mono font-bold text-sm ${
                darkMode ? "bg-[#09090B] text-white" : "bg-white text-slate-900"
              }`}
            >
              DP
            </div>
          </div>
          <div>
            <span className="font-bold tracking-tight text-base block leading-none">
              Dhanalakshmi Poojary
            </span>
            <span className={`text-[11px] font-mono ${theme.mutedText}`}>
              frontend.engineer
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link: NavLinks) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "text-sky-400 bg-sky-500/10"
                    : `${theme.mutedText} hover:text-sky-400`
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className={`p-2 rounded-lg border transition-colors ${theme.subtleBg} hover:border-sky-400/50`}
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Compact Resume Button */}
          <button
            onClick={handleDownloadResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300 transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className={`md:hidden p-2 rounded-lg border ${theme.subtleBg}`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 py-4 space-y-2 ${
            darkMode
              ? "bg-[#09090B] border-zinc-800"
              : "bg-white border-slate-200"
          }`}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === link.id
                  ? "bg-sky-500/10 text-sky-400"
                  : theme.mutedText
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              handleDownloadResume();
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-mono font-semibold bg-sky-400 text-zinc-950"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
