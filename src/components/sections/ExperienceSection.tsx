import { EXPERIENCE } from "../../data/index";
import type { ReusableProps } from "../../types/portfolio";

function ExperienceSection(props: ReusableProps) {
  const { theme } = props || {};
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-t border-zinc-800/50"
    >
      <div className="mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
          04 // Career Timeline
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
          Work Experience
        </h2>
      </div>

      <div className="relative border-l-2 border-zinc-800 ml-3 sm:ml-4 space-y-10">
        {EXPERIENCE.map((exp, idx) => (
          <div key={exp.id} className="relative pl-7 sm:pl-9">
            {/* Glowing Timeline Node */}
            <span
              className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                idx === 0
                  ? "bg-sky-400 border-zinc-950 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                  : "bg-zinc-900 border-emerald-400"
              }`}
            />

            <div className={`p-6 rounded-2xl border ${theme.cardStatic}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                  <div className="text-sm font-medium text-sky-400">
                    {exp.company}
                  </div>
                </div>
                <div className="sm:text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-mono border ${theme.badge}`}
                  >
                    {exp.duration}
                  </span>
                  <div className={`text-xs font-mono mt-1 ${theme.mutedText}`}>
                    {exp.projectHighlight}
                  </div>
                </div>
              </div>

              <ul className="space-y-2 mt-4">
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

              <div className="mt-4 pt-4 border-t border-zinc-800/60 flex flex-wrap gap-1.5">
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
          </div>
        ))}
      </div>
    </section>
  );
}
export default ExperienceSection;
