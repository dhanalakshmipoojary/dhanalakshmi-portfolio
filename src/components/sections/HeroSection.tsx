import {
  Mail,
  Download,
  ArrowUpRight,
  MapPin,
  Phone,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../assets/BrandIcons';
import {profileData} from '../../data';
import type {commonProps} from '../../types/portfolio';

function HeroSection(props:commonProps){
  const {theme, scrollToSection, handleDownloadResume} = props || {};
return(
  <section id="home" className="pt-16 pb-20 sm:pt-24 sm:pb-28 relative">
          {/* Subtle Ambient Glow */}
          <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute top-20 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />

          <div className="max-w-3xl relative">
            {/* Status Pill Badge */}
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-6 ${theme.subtleBg}`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-emerald-400 font-medium">
                {profileData.locationText} • 6+ Years Frontend Engineering
              </span>
            </div>

            {/* Name & Title */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Hi, I’m{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                Dhanalakshmi Poojary
              </span>
              .
            </h1>

            <h2 className="mt-4 text-lg sm:text-2xl font-semibold tracking-tight text-sky-400">
              Frontend Engineer | React.js | Next.js | TypeScript
            </h2>

            {/* Location & Quick Contact Meta */}
            <div className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-mono ${theme.mutedText}`}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" /> {profileData.locationText}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400" /> {profileData.phoneNumber}
              </span>
              <a href={`mailto:${profileData.emailAddress}`} className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-sky-400" /> {profileData.emailAddress}
              </a>
            </div>

            {/* Short Compelling Intro */}
            <p className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${theme.mutedText}`}>
              Frontend Engineer with <span className="font-semibold text-sky-400">6+ years of experience</span>{' '}
              building scalable, high-performance web applications using React.js, Next.js, and
              TypeScript. Proven track record cutting page load times by{' '}
              <span className="font-semibold text-emerald-400">35%</span> and reducing production
              defects by <span className="font-semibold text-emerald-400">20%</span> through
              reusable component architecture, automated testing, enterprise integrations (Google
              Maps, Razorpay, Twilio, Firebase FCM), and AI-assisted workflows (Cursor, Kiro,
              GitHub Copilot).
            </p>

            {/* Primary & Secondary CTAs + Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-sky-400 text-zinc-950 hover:bg-sky-300 transition-all shadow-lg shadow-sky-500/20"
              >
                Contact Me
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleDownloadResume}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${theme.card}`}
              >
                <Download className="w-4 h-4 text-emerald-400" />
                Download Resume
              </button>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className={`p-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:border-sky-400/50 ${theme.cardStatic}`}
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-5 h-5 text-sky-400" />
                </a>
              </div>
            </div>
          </div>
        </section>
)
}

export default HeroSection;