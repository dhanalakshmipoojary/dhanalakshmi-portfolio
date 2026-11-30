import {
  PhoneCall,
  Activity,
  CreditCard,
  Bell,
} from "lucide-react";
import type { Project } from "../../types/portfolio";


// --- BROWSER UI MOCKUP ILLUSTRATIONS (CSS-based realistic previews) ---
const ProjectPreviewIllustration: React.FC<{
  type: Project["mockupType"];
  darkMode: boolean;
}> = ({ type, darkMode }) => {
  const frameBg = darkMode
    ? "bg-zinc-950 border-zinc-800"
    : "bg-slate-100 border-slate-200";
  const topBarBg = darkMode
    ? "bg-zinc-900 border-zinc-800"
    : "bg-white border-slate-200";

  return (
    <div className={`rounded-xl border overflow-hidden shadow-2xl ${frameBg}`}>
      {/* Browser Top Chrome */}
      <div
        className={`px-3.5 py-2.5 border-b flex items-center justify-between ${topBarBg}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div
          className={`px-3 py-0.5 rounded-md text-[10px] font-mono truncate max-w-[220px] ${
            darkMode
              ? "bg-zinc-950 text-zinc-400 border border-zinc-800"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {type === "gblack-admin" && "admin.gblack.mobility/dispatch"}
          {type === "gblack-partner" && "partner.gblack.mobility/trips"}
          {type === "john-deere" && "expertconnect.deere.com/support"}
          {type === "markys-rex" && "publishing.markys-rex.io/workflows"}
          {type === "igoalzero" && "app.igoalzero.com/theme-system"}
        </div>
        <div className="w-8" />
      </div>

      {/* Screen Content */}
      <div className="p-4 h-60 sm:h-64 flex flex-col justify-between relative overflow-hidden">
        {type === "gblack-admin" && (
          <>
            <div className="grid grid-cols-3 gap-2.5 z-10">
              <div
                className={`p-2.5 rounded-lg border ${darkMode ? "bg-zinc-900/90 border-zinc-800" : "bg-white border-slate-200"}`}
              >
                <div className="text-[10px] font-mono text-zinc-400">
                  DAILY VOLUME
                </div>
                <div className="text-base font-bold text-sky-400 flex items-center justify-between mt-0.5">
                  ~100/day <Activity className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
              <div
                className={`p-2.5 rounded-lg border ${darkMode ? "bg-zinc-900/90 border-zinc-800" : "bg-white border-slate-200"}`}
              >
                <div className="text-[10px] font-mono text-zinc-400">
                  LOAD TIME
                </div>
                <div className="text-sm font-bold text-emerald-400 mt-1">
                  -35% Faster
                </div>
              </div>
              <div
                className={`p-2.5 rounded-lg border ${darkMode ? "bg-zinc-900/90 border-zinc-800" : "bg-white border-slate-200"}`}
              >
                <div className="text-[10px] font-mono text-zinc-400">
                  PAY & ALERTS
                </div>
                <div className="text-[11px] font-semibold text-amber-400 flex items-center gap-1 mt-1">
                  <CreditCard className="w-3 h-3" /> Razorpay • FCM
                </div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2.5 mt-2.5 flex-1 z-10">
              <div
                className={`col-span-3 rounded-lg border p-2.5 relative overflow-hidden flex flex-col justify-between ${
                  darkMode
                    ? "bg-zinc-900 border-zinc-800"
                    : "bg-slate-200/70 border-slate-300"
                }`}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30">
                    Google Maps + WebSocket
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <svg className="w-full h-16 relative" viewBox="0 0 200 60">
                  <path
                    d="M 15 45 Q 75 10, 120 35 T 185 15"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <circle cx="15" cy="45" r="4" fill="#10B981" />
                  <circle cx="120" cy="35" r="5" fill="#38BDF8" />
                  <circle cx="185" cy="15" r="4" fill="#F43F5E" />
                </svg>
                <div className="relative flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
                  <PhoneCall className="w-3 h-3 text-emerald-400" /> Twilio
                  Voice & Escalations Active
                </div>
              </div>

              <div className="col-span-2 flex flex-col gap-1.5 justify-between">
                {[
                  {
                    id: "Trip & Pilot",
                    status: "Live Filter",
                    color: "text-sky-400 bg-sky-500/10",
                  },
                  {
                    id: "Escalation #42",
                    status: "FCM Sent",
                    color: "text-emerald-400 bg-emerald-500/10",
                  },
                  {
                    id: "Ticketing",
                    status: "Validated",
                    color: "text-amber-400 bg-amber-500/10",
                  },
                ].map((trip) => (
                  <div
                    key={trip.id}
                    className={`p-2 rounded-lg border flex items-center justify-between ${
                      darkMode
                        ? "bg-zinc-900/90 border-zinc-800"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <span className="text-[10px] font-mono font-semibold">
                      {trip.id}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${trip.color}`}
                    >
                      {trip.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {type === "gblack-partner" && (
          <div className="flex flex-col h-full justify-between gap-2.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold">
                  Partner Trip & Pilot Console
                </div>
                <div className="text-[10px] text-zinc-400 font-mono">
                  Shared UI • Maps • Razorpay • Twilio
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Bell className="w-3 h-3" /> FCM Live
              </span>
            </div>
            <div className="space-y-2 flex-1 flex flex-col justify-center">
              {[
                {
                  route: "Guest & Pilot Dispatch Queue",
                  detail: "Dynamic Search & Filter",
                  state: "Active",
                },
                {
                  route: "Razorpay Settlement & Billing",
                  detail: "Real-Time Sync",
                  state: "Verified",
                },
                {
                  route: "Twilio Call & Issue Escalation",
                  detail: "WebSocket Stream",
                  state: "Ready",
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-lg border flex items-center justify-between ${
                    darkMode
                      ? "bg-zinc-900 border-zinc-800"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium">{row.route}</div>
                    <div className="text-[10px] text-zinc-400 font-mono">
                      {row.detail}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-400">
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "john-deere" && (
          <div className="flex flex-col h-full justify-between gap-2.5">
            <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                <span className="text-xs font-semibold">
                  ExpertConnect (John Deere)
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">
                -20% Defects
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              <div
                className={`p-2.5 rounded-lg border ${darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-200"}`}
              >
                <div className="text-[10px] font-mono text-emerald-400">
                  UI STABILITY
                </div>
                <div className="text-xs font-bold mt-1">
                  Multi-Select & Nav State
                </div>
                <div className="mt-2 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-4/5" />
                </div>
              </div>
              <div
                className={`p-2.5 rounded-lg border ${darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-200"}`}
              >
                <div className="text-[10px] font-mono text-sky-400">
                  E2E AUTOMATION
                </div>
                <div className="text-xs font-bold mt-1">
                  WebdriverIO + Actions
                </div>
                <div className="mt-2 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-400 w-5/6" />
                </div>
              </div>
              <div
                className={`col-span-2 p-2.5 rounded-lg border flex items-center justify-between ${
                  darkMode
                    ? "bg-zinc-900 border-zinc-800"
                    : "bg-white border-slate-200"
                }`}
              >
                <div>
                  <div className="text-xs font-medium">
                    Next.js + TypeScript Support Portal
                  </div>
                  <div className="text-[10px] text-zinc-400 font-mono">
                    Global Client Collaboration • Agile
                  </div>
                </div>
                <span className="px-2 py-1 rounded text-[10px] font-mono bg-sky-500/15 text-sky-400">
                  CI Passing
                </span>
              </div>
            </div>
          </div>
        )}

        {type === "markys-rex" && (
          <div className="flex flex-col h-full justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                Marky&apos;s &amp; Rex Publishing Suite
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/15 text-violet-400">
                React.js + REST APIs
              </span>
            </div>
            <div
              className={`p-3 rounded-lg border space-y-2 ${darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-200"}`}
            >
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-zinc-400">
                  Publishing Automation &amp; State
                </span>
                <span className="text-emerald-400">Core Web Vitals ↑</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2 rounded bg-zinc-950/60 border border-zinc-800/80 text-[10px] font-mono">
                  <div className="text-zinc-400">ARCHITECTURE</div>
                  <div className="text-sky-400 font-semibold mt-0.5">
                    Modular React UI
                  </div>
                </div>
                <div className="p-2 rounded bg-zinc-950/60 border border-zinc-800/80 text-[10px] font-mono">
                  <div className="text-zinc-400">ACCESSIBILITY</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">
                    WCAG &amp; Visual Parity
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 h-2 rounded-full bg-sky-500/40" />
              <div className="flex-1 h-2 rounded-full bg-emerald-500/40" />
              <div className="flex-1 h-2 rounded-full bg-violet-500/40" />
            </div>
          </div>
        )}

        {type === "igoalzero" && (
          <div className="flex flex-col h-full justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                iGoalZERO Configurable Design System
              </span>
              <span className="text-[10px] font-mono text-amber-400">
                Dynamic Theming
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Theme Tokens", val: "Dynamic" },
                { label: "SaaS Modules", val: "Multi-App" },
                { label: "UI Reuse", val: "High" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg border ${darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-200"}`}
                >
                  <div className="text-[9px] font-mono text-zinc-400">
                    {stat.label}
                  </div>
                  <div className="text-sm font-bold text-sky-400 mt-0.5">
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>
            <div
              className={`p-2.5 rounded-lg border flex items-center justify-between ${darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-200"}`}
            >
              <span className="text-[11px] font-mono text-zinc-400">
                CodeCraft Technologies • SaaS UI
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                Configurable
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPreviewIllustration;