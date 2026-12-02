import React from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

// --- SMOOTH SCROLL-REVEAL COMPONENT (IntersectionObserver, Zero Extra Dependencies) ---
const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}> = ({ children, delay = 0, direction = "up", className = "" }) => {
  const { ref, isVisible } = useScrollReveal();

  const hiddenTransform = {
    up: "translate-y-7 opacity-0",
    left: "-translate-x-7 opacity-0",
    right: "translate-x-7 opacity-0",
    scale: "scale-95 opacity-0",
  }[direction];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible
          ? "translate-y-0 translate-x-0 scale-100 opacity-100"
          : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
