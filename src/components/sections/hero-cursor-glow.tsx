"use client";

import { useEffect, useRef } from "react";

export function HeroCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const section = glow?.closest("section");
    if (!glow || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function handleMove(event: MouseEvent) {
      const rect = section!.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      glow!.style.setProperty("--glow-x", `${x}%`);
      glow!.style.setProperty("--glow-y", `${y}%`);
      glow!.classList.add("hero-glow-cursor--tracking");
    }

    function handleLeave() {
      glow!.classList.remove("hero-glow-cursor--tracking");
      glow!.style.removeProperty("--glow-x");
      glow!.style.removeProperty("--glow-y");
    }

    section.addEventListener("mousemove", handleMove);
    section.addEventListener("mouseleave", handleLeave);
    return () => {
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="hero-glow-cursor pointer-events-none absolute inset-0 -z-10"
    />
  );
}
