import {
  Mail,
  Download,
  FolderKanban,
  MapPin,
  Send,
  MessageSquare,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../assets/BrandIcons";
import { profileData } from "../../data";
import type { HeroSectionProps } from "../../types/portfolio";
import { useState } from "react";

function HeroSection(props: HeroSectionProps) {
  const {
    theme,
    scrollToSection,
    handleDownloadResume,
    heroMounted,
    darkMode,
  } = props || {};
  const {
    locationText,
    emailAddress,
    githubUrl,
    linkedinUrl,
    profilePhotoPath,
    whatsappNumber,
  } = profileData || {};
  const [profileImgError, setProfileImgError] = useState<boolean>(false);

  return (
    <section id="home" className="pt-14 pb-20 sm:pt-20 sm:pb-24 relative">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute top-20 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative">
        {/* Left Column: Positioning, Concise Intro & CTAs */}
        <div
          className={`lg:col-span-7 transition-all duration-700 ease-out ${
            heroMounted
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          {/* Status Pill Badge */}
          <div
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-6 ${theme.subtleBg}`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-emerald-400 font-medium">
              Available for Freelance &amp; Contract Projects • Open to Remote
              Roles
            </span>
          </div>

          {/* Name & Professional Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12]">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Dhanalakshmi Poojary
            </span>
          </h1>

          <h2 className="mt-3.5 text-lg sm:text-xl font-semibold tracking-tight text-sky-400">
            Senior Frontend Engineer | React.js | Next.js | TypeScript
          </h2>

          {/* Location & Quick Contact Meta */}
          <div
            className={`mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-mono ${theme.mutedText}`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sky-400" /> {locationText}
            </span>
            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" /> {emailAddress}
            </a>
          </div>

          {/* Concise Introduction */}
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${theme.mutedText}`}
          >
            Frontend Engineer with{" "}
            <span className="font-semibold text-sky-400">
              6.7+ years of experience
            </span>{" "}
            architecting scalable React.js, Next.js, and TypeScript
            applications. Proven impact cutting page load times by{" "}
            <span className="font-semibold text-emerald-400">35%</span> and
            reducing production defects by{" "}
            <span className="font-semibold text-emerald-400">20%</span> through
            reusable component systems, automated E2E testing, and real-time
            integrations.
          </p>

          {/* Primary & Secondary CTAs + Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-sky-400 text-zinc-950 hover:bg-sky-300 active:scale-[0.98] transition-all shadow-lg shadow-sky-500/20"
            >
              <Send className="w-4 h-4" />
              Hire Me / Start a Project
            </button>

            <button
              onClick={() => scrollToSection("projects")}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border active:scale-[0.98] transition-all ${theme.card}`}
            >
              <FolderKanban className="w-4 h-4 text-sky-400" />
              View Projects
            </button>

            <button
              onClick={handleDownloadResume}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border active:scale-[0.98] transition-all ${theme.card}`}
            >
              <Download className="w-4 h-4 text-emerald-400" />
              Resume
            </button>

            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hi Dhanalakshmi, I visited your portfolio and would like to discuss a project/role.",
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                className={`p-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 ${theme.cardStatic}`}
              >
                <MessageSquare className="w-5 h-5 text-emerald-400" />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className={`p-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:border-sky-400/50 ${theme.cardStatic}`}
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className={`p-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:border-sky-400/50 ${theme.cardStatic}`}
              >
                <LinkedinIcon className="w-5 h-5 text-sky-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Photo Card */}
        <div
          style={{ transitionDelay: "150ms" }}
          className={`lg:col-span-5 flex justify-center lg:justify-end transition-all duration-700 ease-out ${
            heroMounted
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-6 scale-95 opacity-0"
          }`}
        >
          <div className="group relative w-64 sm:w-72 lg:w-80">
            {/* Decorative Gradient Backdrop */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-sky-400/30 via-cyan-400/15 to-emerald-400/30 blur-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            <div
              className={`relative rounded-3xl p-2 border shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 ${
                darkMode
                  ? "bg-[#18181B] border-zinc-800"
                  : "bg-white border-slate-200"
              }`}
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-900 flex items-center justify-center">
                {!profileImgError ? (
                  <img
                    src={profilePhotoPath}
                    alt="Dhanalakshmi Poojary – Senior Frontend Engineer"
                    onError={() => setProfileImgError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 text-center p-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 text-zinc-950 font-mono font-extrabold text-2xl flex items-center justify-center shadow-lg">
                      DP
                    </div>
                    <span className="mt-3 text-xs font-mono text-zinc-400">
                      Save photo to public/images/profile.jpg
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle Bottom Caption Strip */}
              <div className="mt-2.5 px-2 py-1.5 flex items-center justify-between text-xs font-mono">
                <span className="text-sky-400 font-semibold">
                  React • Next.js • TS
                </span>
                <span className="text-emerald-400">6.7+ Yrs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
