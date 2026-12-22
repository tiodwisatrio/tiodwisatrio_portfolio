"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Cubes = dynamic(
  () => import("./BackgroundCubesGrid").then((module) => module.BackgroundCubesGrid),
  { ssr: false },
);

export function HeroCubes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(container);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      setReady(!motion.matches);
    };
    motion.addEventListener("change", start);

    const intro = document.querySelector("[data-site-intro]");
    const animations = intro?.getAnimations() ?? [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(start);

    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#04071d]"
    >
      {ready && visible && (
        <Cubes
          variant="isometric"
          className="motion-safe:animate-[hero-cubes-in_1.4s_ease-out_both]"
          cellSize={110}
          topColor="#0c1635"
          leftColor="#070d24"
          rightColor="#111d40"
          glowColor="#1d4ed8"
          glow={0.35}
          amplitude={0.55}
          idleRipples
        />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,7,29,0.48)_0%,rgba(4,7,29,0.3)_45%,rgba(4,7,29,0.7)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-transparent to-black-100" />
    </div>
  );
}
