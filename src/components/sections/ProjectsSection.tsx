import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { GithubIcon } from "../../assets/BrandIcons";
import {
  PROJECTS,
} from "../../data/index";
import ProjectPreviewIllustration from '../ui/ProjectPreviewMockup';

function ProjectsSection({theme, setSelectedProject,darkMode}:any){
   const [projectFilter, setProjectFilter] = useState<
      "All" | "Enterprise Portals" | "Performance & Design Systems"
    >("All");
    const filteredProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);
  return (
    <section
          id="projects"
          className="py-16 sm:py-20 border-t border-zinc-800/50"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
                03 // Featured Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Production Portals & Case Studies
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              className={`inline-flex flex-wrap p-1 rounded-xl border self-start ${theme.subtleBg}`}
            >
              {(
                [
                  "All",
                  "Enterprise Portals",
                  "Performance & Design Systems",
                ] as const
              ).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setProjectFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                    projectFilter === tab
                      ? "bg-sky-400 text-zinc-950 shadow-sm"
                      : `${theme.mutedText} hover:text-sky-400`
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={`rounded-2xl border p-6 sm:p-8 transition-all ${theme.card}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Browser-Framed UI Mockup Preview */}
                  <div
                    className={`lg:col-span-6 ${
                      index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ProjectPreviewIllustration
                      type={project.mockupType}
                      darkMode={darkMode}
                    />
                  </div>

                  {/* Project Architecture & Details */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-sky-500/15 text-sky-400 border border-sky-500/30">
                        {project.category}
                      </span>
                      <span className={`text-xs font-mono ${theme.mutedText}`}>
                        {project.role} • {project.duration}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-emerald-400 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className={`text-sm leading-relaxed ${theme.mutedText}`}>
                      {project.description}
                    </p>

                    {/* Key Responsibilities Bullets */}
                    <ul className="space-y-2">
                      {project.highlights.slice(0, 3).map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm"
                        >
                          <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span className={theme.mutedText}>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${theme.badge}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-sky-400 text-zinc-950 hover:bg-sky-300 transition-colors"
                      >
                        View Architecture & Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold border transition-colors ${theme.subtleBg} hover:border-sky-400/50`}
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
  )
}

export default ProjectsSection;