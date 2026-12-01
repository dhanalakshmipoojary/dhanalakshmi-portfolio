const ProjectScreenshot: React.FC<{
  imageUrl: string;
  browserLabel?: string;
  title: string;
  darkMode: boolean;
}> = ({ imageUrl, browserLabel, title, darkMode }) => {
  const frameBg = darkMode
    ? "bg-zinc-950 border-zinc-800"
    : "bg-slate-100 border-slate-200";
  const topBarBg = darkMode
    ? "bg-zinc-900 border-zinc-800"
    : "bg-white border-slate-200";

  return (
    <div className={`rounded-xl border overflow-hidden shadow-2xl ${frameBg}`}>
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
      <div className="bg-zinc-950 overflow-hidden">
        <img
          src={imageUrl}
          alt={`${title} Screenshot`}
          loading="lazy"
          className="w-full h-auto object-cover object-top block"
        />
      </div>
    </div>
  );
};

export default ProjectScreenshot;
