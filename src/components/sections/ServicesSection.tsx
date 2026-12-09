import {
  CheckCircle2,
  ArrowUpRight,
  Code2,
  LayoutDashboard,
  Wrench,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import type { ServiceSectionProps } from "../../types/portfolio";

function ServiceSection(props: ServiceSectionProps) {
  const { onSelectService, theme } = props || {};
  return (
    <section
      id="services"
      className="py-16 sm:py-20 border-t border-zinc-800/50"
    >
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
              05 // How I Can Help
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              Services for Teams &amp; Founders
            </h2>
          </div>
          <span className="text-xs font-mono text-emerald-400">
            Fast turnaround • Production-ready code • Immediate availability
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: <Code2 className="w-6 h-6 text-sky-400" />,
            badge: "End-to-End Delivery",
            title: "Custom React & Next.js Web Apps",
            description:
              "Full-lifecycle frontend architecture using React.js, Next.js, and TypeScript—complete with REST/GraphQL APIs, Razorpay payments, Google Maps, and real-time WebSockets.",
            deliverables: [
              "Type-safe React / Next.js architecture",
              "API, payment & real-time integrations",
              "SEO & Core Web Vitals optimization",
            ],
          },
          {
            icon: <LayoutDashboard className="w-6 h-6 text-emerald-400" />,
            badge: "Enterprise & B2B",
            title: "SaaS Dashboards & Admin Portals",
            description:
              "Data-dense, multi-role admin and partner portals featuring live map telemetry, advanced search/filtering, role-based access, and reusable component systems.",
            deliverables: [
              "Multi-role Admin & Partner portals",
              "Real-time charts, tables & live tracking",
              "Shared scalable UI component libraries",
            ],
          },
          {
            icon: <Wrench className="w-6 h-6 text-violet-400" />,
            badge: "Rapid Turnaround",
            title: "Figma to Pixel-Perfect Tailwind UI & Bug Fixes",
            description:
              "Transform Figma designs into responsive, accessible Tailwind CSS interfaces—or jump into existing codebases to fix critical UI bugs and boost load speeds.",
            deliverables: [
              "Responsive mobile-first Tailwind UI",
              "Performance tuning (-35% load time)",
              "UI bug resolution & E2E test coverage",
            ],
          },
        ].map((service, idx) => (
          <Reveal key={service.title} delay={idx * 90}>
            <div
              className={`h-full p-6 sm:p-7 rounded-2xl border flex flex-col justify-between transition-all ${theme.card}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className={`p-3 rounded-xl border ${theme.subtleBg}`}>
                    {service.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug">
                  {service.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mt-2.5 ${theme.mutedText}`}
                >
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-mono"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className={theme.mutedText}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectService(service.title)}
                className="mt-6 pt-4 border-t border-zinc-800/60 inline-flex items-center justify-between w-full text-xs font-mono font-semibold text-sky-400 hover:text-sky-300 group/srv"
              >
                <span>Discuss this service</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/srv:translate-x-0.5 group-hover/srv:-translate-y-0.5" />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ServiceSection;
