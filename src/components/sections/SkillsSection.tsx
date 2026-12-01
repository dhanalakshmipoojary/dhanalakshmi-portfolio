import { Code2, Layers, Globe, Terminal, ShieldCheck, Cpu } from "lucide-react";
import type { SkillIconName } from "../../types/portfolio";
import { SKILL_CATEGORIES } from "../../data/index";
import type { ReusableProps } from "../../types/portfolio";

const SkillsSection = (props: ReusableProps) => {
  const { theme } = props || {};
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
      <div className="mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
          02 // Technical Stack
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
          Skills & Engineering Ecosystem
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.title}
            className={`p-6 rounded-2xl border transition-all ${theme.card}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`p-2 rounded-lg border ${theme.subtleBg} ${category.accentColor}`}
              >
                {SKILL_ICON_MAP[category.iconName]}
              </div>
              <h3 className="font-bold text-base">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-colors hover:border-sky-400/50 ${theme.badge}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
