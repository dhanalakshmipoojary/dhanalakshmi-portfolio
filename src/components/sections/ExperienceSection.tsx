import { EXPERIENCE } from "../../data/index";
import type { ReusableProps } from "../../types/portfolio";
import Reveal from "../ui/Reveal";

function ExperienceSection(props: ReusableProps) {
  const { theme } = props || {};
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-t border-zinc-800/50"
    >
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            04 // Career Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Work Experience
          </h2>
        </div>
      </Reveal>

      <div className="relative border-l-2 border-zinc-800 ml-3 sm:ml-4 space-y-8">
        {EXPERIENCE.map((exp, idx) => (
          <Reveal
            key={exp.id}
            delay={idx * 90}
            className="relative pl-7 sm:pl-9"
          >
            {/* Glowing Timeline Node */}
            <span
              className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-2 ${
                idx === 0
                  ? "bg-sky-400 border-zinc-950 shadow-[0_0_12px_rgba(56,189,248,0.8)] animate-pulse"
                  : "bg-zinc-900 border-emerald-400"
              }`}
            />

            <div
              className={`p-6 sm:p-7 rounded-2xl border transition-all ${theme.card}`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-zinc-800/60">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-bold">{exp.role}</h3>
                    {idx === 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-sky-400 mt-1">
                    {exp.company}
                  </div>
                  <div className={`text-xs font-mono mt-1 ${theme.mutedText}`}>
                    Project: {exp.projectHighlight}
                  </div>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-1.5 shrink-0">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                      idx === 0
                        ? "bg-sky-500/15 text-sky-300 border-sky-500/40"
                        : theme.badge
                    }`}
                  >
                    {exp.duration}
                  </span>
                  <span className={`text-[11px] font-mono ${theme.mutedText}`}>
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 mt-4">
                {exp.achievements.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span className={theme.mutedText}>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-zinc-800/60 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`px-2.5 py-0.5 rounded text-[11px] font-mono border ${theme.badge}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export default ExperienceSection;
