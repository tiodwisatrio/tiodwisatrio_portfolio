"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

const Cubes = dynamic(
  () => import("./BackgroundCubesGrid").then((module) => module.BackgroundCubesGrid),
  { ssr: false },
);

const parseHex = (color: string): [number, number, number] | null => {
  const hex = color.trim().replace(/^#/, "");
  if (hex.length === 3) {
    return hex.split("").map((c) => parseInt(c + c, 16)) as [number, number, number];
  }
  if (hex.length === 6) {
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
  }
  return null;
};

const shade = (color: string, amount: number) => {
  const rgb = parseHex(color);
  if (!rgb) return color;
  const target = amount < 0 ? 0 : 255;
  const t = Math.min(Math.abs(amount), 1);
  return `#${rgb
    .map((c) => Math.round(c + (target - c) * t).toString(16).padStart(2, "0"))
    .join("")}`;
};

export function HeroCubes() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lightBase, setLightBase] = useState("#f5f7fc");

  useEffect(() => {
    if (!isLight) return;
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue("--light-page-bg")
      .trim();
    if (value) setLightBase(value);
  }, [isLight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(container);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const w = window as typeof window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const allowed = () => !motion.matches && !connection?.saveData;
    const cancelPending = () => {
      if (idleId !== undefined) {
        w.cancelIdleCallback?.(idleId);
        idleId = undefined;
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
        timeoutId = undefined;
      }
    };
    const start = () => {
      if (cancelled || !allowed()) return;
      cancelPending();
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(() => {
          if (!cancelled && allowed()) setReady(true);
        }, { timeout: 1800 });
      } else {
        timeoutId = window.setTimeout(() => {
          if (!cancelled && allowed()) setReady(true);
        }, 700);
      }
    };
    const sync = () => {
      if (allowed()) {
        start();
      } else {
        cancelPending();
        setReady(false);
      }
    };
    motion.addEventListener("change", sync);
    sync();

    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener("change", sync);
      cancelPending();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hero-background pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#04071d]"
    >
      {ready && (
        <Cubes
          variant="isometric"
          active={visible}
          className="motion-safe:animate-[hero-cubes-in_1.4s_ease-out_both]"
          cellSize={110}
          topColor={isLight ? lightBase : "#0c1635"}
          leftColor={isLight ? shade(lightBase, -0.09) : "#070d24"}
          rightColor={isLight ? shade(lightBase, -0.04) : "#111d40"}
          glowColor={isLight ? shade(lightBase, -0.18) : "#1d4ed8"}
          glow={0.35}
          amplitude={0.55}
          idleRipples
        />
      )}
      <div className="hero-shade absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,7,29,0.48)_0%,rgba(4,7,29,0.3)_45%,rgba(4,7,29,0.7)_100%)]" />
      <div className="hero-fade absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-transparent to-black-100" />
    </div>
  );
}
