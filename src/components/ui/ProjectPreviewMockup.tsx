import { useState } from "react";

const ProjectScreenshot: React.FC<{
  imageUrl: string;
  browserLabel?: string;
  title: string;
  darkMode: boolean;
}> = ({ imageUrl, browserLabel, title, darkMode }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const frameBg = darkMode
    ? "bg-zinc-950 border-zinc-800 group-hover:border-sky-500/40"
    : "bg-slate-100 border-slate-200 group-hover:border-sky-400/50";
  const topBarBg = darkMode
    ? "bg-zinc-900 border-zinc-800"
    : "bg-white border-slate-200";

  if (imgFailed) return null;

  return (
    <div
      className={`group rounded-xl border overflow-hidden shadow-xl transition-all duration-300 ${frameBg}`}
    >
      {/* Browser Top Bar */}
      <div
        className={`px-3.5 py-2 border-b flex items-center justify-between ${topBarBg}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        {browserLabel && (
          <div
            className={`px-3 py-0.5 rounded-md text-[10px] font-mono truncate max-w-[240px] ${
              darkMode
                ? "bg-zinc-950 text-zinc-400 border border-zinc-800"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {browserLabel}
          </div>
        )}
        <span className="w-8" />
      </div>

      {/* Actual Screenshot Image */}
      <div className="bg-zinc-950 overflow-hidden aspect-[16/10]">
        <img
          src={imageUrl}
          alt={`${title} interface preview`}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
};

export default ProjectScreenshot;
