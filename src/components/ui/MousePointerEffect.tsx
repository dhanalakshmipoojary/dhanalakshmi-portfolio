import React from "react";
import { useMousePointer } from "../../hooks/useMousePointer";

// --- SMOOTH MOUSE POINTER SPOTLIGHT & TRAILING RING (Desktop Only, GPU-Accelerated) ---
const MousePointerEffect: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const { glowRef, ringRef, visible } = useMousePointer();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-300 hidden md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Soft Ambient Cursor Glow */}
      <div
        ref={glowRef}
        className="w-[480px] h-[480px] rounded-full will-change-transform"
        style={{
          background: darkMode
            ? "radial-gradient(circle, rgba(56,189,248,0.11) 0%, rgba(16,185,129,0.05) 35%, transparent 70%)"
            : "radial-gradient(circle, rgba(14,165,233,0.10) 0%, rgba(16,185,129,0.04) 35%, transparent 70%)",
        }}
      />

      {/* Smooth Trailing Cursor Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-sky-400/45 transition-[border-color] duration-200 will-change-transform"
      />
    </div>
  );
};

export default MousePointerEffect;
