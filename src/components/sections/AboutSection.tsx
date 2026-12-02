import { Briefcase, Sparkles, GraduationCap, Award } from "lucide-react";
import type { ReusableProps } from "../../types/portfolio";
import Reveal from "../ui/Reveal";

function AboutSection({ theme }: ReusableProps) {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-zinc-800/50">
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            01 // About Me
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Engineering Scalable Web Applications
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Narrative Card */}
        <Reveal delay={80} className="lg:col-span-7">
          <div
            className={`h-full p-6 sm:p-8 rounded-2xl border flex flex-col justify-between ${theme.cardStatic}`}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>
                  6.7+ Years Frontend Craftsmanship • Mangaluru, India
                </span>
              </div>
              <h3 className="text-xl font-bold leading-snug">
                Delivering fast, reliable enterprise web platforms with
                measurable impact.
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed ${theme.mutedText}`}
              >
                With{" "}
                <strong className="text-sky-400 font-medium">
                  6.7+ years of experience
                </strong>{" "}
                across React.js, Next.js, TypeScript, and JavaScript (ES6+), I
                build scalable interfaces and reusable component
                architectures—cutting page load times by{" "}
                <strong className="text-emerald-400 font-medium">35%</strong>{" "}
                and reducing production defects by{" "}
                <strong className="text-emerald-400 font-medium">20%</strong>. I
                also integrate real-time and enterprise services including
                Google Maps, Razorpay, Twilio, WebSockets, and Firebase FCM,
                while accelerating delivery with Cursor, Kiro, and GitHub
                Copilot.
              </p>
              <p
                className={`text-sm sm:text-base leading-relaxed ${theme.mutedText}`}
              >
                I approach scalable application engineering through clear state
                boundaries (TanStack Query, Redux Toolkit, Zustand), automated
                testing (Vitest, WebdriverIO, GitHub Actions), and end-to-end
                API/product thinking across global teams.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-800/60 flex flex-wrap gap-2">
              {[
                "-35% Page Load Time",
                "-20% Production Defects",
                "WebdriverIO + CI/CD",
                "Cursor & Copilot",
              ].map((pill) => (
                <span
                  key={pill}
                  className={`px-3 py-1 rounded-full text-xs font-mono border ${theme.badge}`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right Stacked Bento Highlight Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <Reveal delay={140}>
            <div
              className={`p-5 rounded-2xl border transition-all ${theme.card}`}
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-sky-400">
                    EXPERIENCE
                  </div>
                  <h4 className="text-base font-bold mt-0.5">
                    6.7+ Years Frontend Engineering
                  </h4>
                  <p
                    className={`text-xs sm:text-sm mt-1 leading-relaxed ${theme.mutedText}`}
                  >
                    Robosoft Technologies (GBlack), PruTech / John Deere
                    (ExpertConnect), Impelsys (Marky&apos;s &amp; Rex), and
                    CodeCraft Technologies (iGoalZERO).
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div
              className={`p-5 rounded-2xl border transition-all ${theme.card}`}
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-emerald-400">
                    EDUCATION
                  </div>
                  <h4 className="text-base font-bold mt-0.5">
                    B.E. in Computer Science &amp; Engineering
                  </h4>
                  <p
                    className={`text-xs sm:text-sm mt-1 leading-relaxed ${theme.mutedText}`}
                  >
                    Srinivas Institute of Technology, Mangaluru (2016–2020) •
                    CGPA: 7.42
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div
              className={`p-5 rounded-2xl border transition-all ${theme.card}`}
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-violet-400">
                    CERTIFICATION
                  </div>
                  <h4 className="text-base font-bold mt-0.5">
                    NPTEL Certification – Cloud Computing
                  </h4>
                  <p
                    className={`text-xs sm:text-sm mt-1 leading-relaxed ${theme.mutedText}`}
                  >
                    Strong foundation in cloud concepts, distributed delivery,
                    and scalable web architecture.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
export default AboutSection;
