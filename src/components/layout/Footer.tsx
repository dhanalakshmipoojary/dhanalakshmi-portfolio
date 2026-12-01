import type { FooterProps } from "../../types/portfolio";

function Footer(props: FooterProps) {
  const { scrollToSection } = props || {};
  return (
    <footer className="border-t border-zinc-800/60 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div>
          © {new Date().getFullYear()} Dhanalakshmi Poojary. Mangaluru, India.
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollToSection("home")}
            className="hover:text-sky-400 transition-colors"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
