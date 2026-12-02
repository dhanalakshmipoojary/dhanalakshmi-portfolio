import { Code2, Layers, Globe, Terminal, ShieldCheck, Cpu } from "lucide-react";
import type { SkillIconName, SkillSectionProps } from "../../types/portfolio";
import { SKILL_CATEGORIES } from "../../data/index";
import Reveal from "../ui/Reveal";

const SkillsSection = (props: SkillSectionProps) => {
  const { theme, darkMode } = props || {};
  const SKILL_ICON_MAP: Record<SkillIconName, React.ReactNode> = {
    code: <Code2 className="w-5 h-5 text-sky-400" />,
    layers: <Layers className="w-5 h-5 text-violet-400" />,
    globe: <Globe className="w-5 h-5 text-amber-400" />,
    shield: <ShieldCheck className="w-5 h-5 text-rose-400" />,
    terminal: <Terminal className="w-5 h-5 text-cyan-400" />,
    cpu: <Cpu className="w-5 h-5 text-emerald-400" />,
  };
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-zinc-800/50">
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            02 // Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Skills & Engineering Ecosystem
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CATEGORIES.map((category, idx) => (
          <Reveal key={category.title} delay={idx * 70}>
            <div
              className={`h-full p-6 rounded-2xl border transition-all ${
                category.featured
                  ? darkMode
                    ? "bg-[#18181B] border-sky-500/40 shadow-lg shadow-sky-500/5 hover:-translate-y-0.5"
                    : "bg-white border-sky-400/50 shadow-md hover:-translate-y-0.5"
                  : theme.card
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg border ${theme.subtleBg} ${category.accentColor}`}
                  >
                    {SKILL_ICON_MAP[category.iconName]}
                  </div>
                  <h3 className="font-bold text-base">{category.title}</h3>
                </div>
                {category.featured && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    Primary
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const isPrimaryFrontend = [
                    "React.js",
                    "Next.js",
                    "TypeScript",
                    "JavaScript (ES6+)",
                    "Tailwind CSS",
                  ].includes(skill);

                  return (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-all hover:scale-105 ${
                        isPrimaryFrontend
                          ? "bg-sky-500/15 text-sky-300 border-sky-500/40 font-semibold"
                          : `${theme.badge} hover:border-sky-400/50`
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
