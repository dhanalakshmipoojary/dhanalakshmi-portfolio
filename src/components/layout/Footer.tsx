import type { FooterProps } from "../../types/portfolio";

function Footer(props: FooterProps) {
  const { scrollToSection } = props || {};
  return (
    <footer className="border-t border-zinc-800/60 py-8 text-center text-xs font-mono text-zinc-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>
          © {new Date().getFullYear()} Dhanalakshmi Poojary. Built with React,
          TypeScript & Tailwind CSS.
        </span>
        <button
          onClick={() => scrollToSection("home")}
          className="text-sky-400 hover:text-sky-300 transition-colors"
        >
          Back to Top ↑
        </button>
      </div>
    </footer>
  );
}
export default Footer;
