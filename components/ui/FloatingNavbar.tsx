"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  type Easing,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { TioLogo, TIO_NAME } from "./TioLogo";
import { FiArrowUpRight, FiGrid, FiHome, FiLayers, FiMail, FiUser } from "react-icons/fi";
import type { IconType } from "react-icons";
import { useTheme } from "next-themes";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa6";

const sectionIdFromLink = (link: string) =>
  link === "/" ? "home" : link.replace(/^\//, "");

const mobileIcons: Record<string, IconType> = {
  home: FiHome,
  about: FiUser,
  projects: FiGrid,
  services: FiLayers,
  contact: FiMail,
};

// Matches the blue gradient used by the CTA button.
const indicatorGradient =
  "linear-gradient(135deg, #172554 0%, #1d4ed8 50%, #1e3a8a 100%)";

const hopTiming = {
  duration: 0.55,
  times: [0, 0.45, 1],
  ease: ["easeOut", "easeIn"] as Easing[],
};

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.JSX.Element;
  }[];
  className?: string;
}) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [themeReady, setThemeReady] = useState(false);
  useEffect(() => setThemeReady(true), []);

  const [activeId, setActiveId] = useState("home");
  const [settledId, setSettledId] = useState<string | null>("home");
  const hasSettledInitially = useRef(false);

  useLayoutEffect(() => {
    if (!hasSettledInitially.current) {
      hasSettledInitially.current = true;
      return;
    }
    setSettledId(null);
    const timer = window.setTimeout(() => setSettledId(activeId), 550);
    return () => window.clearTimeout(timer);
  }, [activeId]);

  const desktopItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  // Desktop indicator motion values — the source of truth is always their
  // *live* value, so a hop triggered mid-flight of the previous one just
  // continues smoothly instead of relying on a React-state snapshot.
  const dLeft = useMotionValue(0);
  const dWidth = useMotionValue(0);
  const dTop = useMotionValue(0);
  const dHeight = useMotionValue(32);
  const dY = useMotionValue(0);

  const desktopMounted = useRef(false);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) {
      if (window.location.pathname.startsWith("/projects/")) {
        setActiveId("projects");
      }
      return;
    }

    const sectionIds = [
      ...navItems.map((item) => sectionIdFromLink(item.link)),
      "approach",
      "faq",
    ];
    let frame: number | null = null;
    let scrollIdleTimer: ReturnType<typeof setTimeout> | undefined;

    const updateActiveSection = () => {
      frame = null;
      if (navigationTimer.current !== undefined) return;

      const readingLine = window.innerHeight / 2;
      let closestTop = -Infinity;
      let currentId = "home";

      for (const id of sectionIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= readingLine && top > closestTop) {
          closestTop = top;
          currentId = id;
        }
      }
      // Proses Kerja and FAQ belong to Services and have no separate menu items.
      setActiveId(currentId === "approach" || currentId === "faq" ? "services" : currentId);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(updateActiveSection);
    };

    const finishNavigation = () => {
      clearTimeout(scrollIdleTimer);
      clearTimeout(navigationTimer.current);
      navigationTimer.current = undefined;
      scheduleUpdate();
    };

    const handleScroll = () => {
      if (navigationTimer.current !== undefined) {
        clearTimeout(scrollIdleTimer);
        scrollIdleTimer = setTimeout(finishNavigation, 150);
      }
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(home.closest("main") ?? document.body);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("scrollend", finishNavigation);
    scheduleUpdate();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scrollend", finishNavigation);
      if (frame !== null) cancelAnimationFrame(frame);
      clearTimeout(scrollIdleTimer);
      clearTimeout(navigationTimer.current);
      navigationTimer.current = undefined;
    };
  }, [navItems]);

  const activeIdx = navItems.findIndex(
    (item) => sectionIdFromLink(item.link) === activeId,
  );

  // Desktop: shrink into a ball, hop upward, land and grow back into a pill.
  useEffect(() => {
    const el = desktopItemRefs.current[activeIdx];
    if (!el) return;
    const targetLeft = el.offsetLeft;
    const targetWidth = el.offsetWidth;

    if (!desktopMounted.current) {
      desktopMounted.current = true;
      dLeft.set(targetLeft);
      dWidth.set(targetWidth);
      dTop.set(0);
      dHeight.set(32);
      dY.set(0);
      return;
    }

    const ballCenterLeft = targetLeft + targetWidth / 2 - 8;

    animate(dLeft, [dLeft.get(), ballCenterLeft, targetLeft], hopTiming);
    animate(dWidth, [dWidth.get(), 16, targetWidth], hopTiming);
    animate(dTop, [0, 8, 0], hopTiming);
    animate(dHeight, [32, 16, 32], hopTiming);
    animate(dY, [0, -22, 0], hopTiming);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  useEffect(() => {
    const handleResize = () => {
      const el = desktopItemRefs.current[activeIdx];
      if (!el) return;
      dLeft.set(el.offsetLeft);
      dWidth.set(el.offsetWidth);
      dTop.set(0);
      dHeight.set(32);
      dY.set(0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = resolvedTheme === "light" ? "dark" : "light";
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (
          callback: () => void | Promise<void>,
        ) => { finished: Promise<void> };
      }
    ).startViewTransition;

    if (!startViewTransition || reduceMotion) {
      root.classList.add("theme-transition");
      setTheme(nextTheme);
      window.setTimeout(() => root.classList.remove("theme-transition"), 500);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);
    root.classList.add("theme-switching");

    try {
      const transition = startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const settle = () =>
              requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
            setTheme(nextTheme);
            if (root.classList.contains(nextTheme)) {
              settle();
              return;
            }
            const observer = new MutationObserver(() => {
              if (root.classList.contains(nextTheme)) {
                observer.disconnect();
                settle();
              }
            });
            observer.observe(root, { attributes: true, attributeFilter: ["class"] });
            window.setTimeout(() => {
              observer.disconnect();
              settle();
            }, 500);
          }),
      );
      transition.finished.finally(() => root.classList.remove("theme-switching"));
    } catch {
      root.classList.remove("theme-switching");
      setTheme(nextTheme);
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string,
  ) => {
    // The "home" landmark only exists while the Home page tree is mounted —
    // a reliable check regardless of what pushState has done to the URL bar.
    if (!document.getElementById("home")) return;
    const id = sectionIdFromLink(link);
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    clearTimeout(navigationTimer.current);
    navigationTimer.current = setTimeout(() => {
      navigationTimer.current = undefined;
    }, 2000);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", link);
    setActiveId(id);
  };

  return (
    <>
      <div
        className={cn(
          "flex flex-col w-full max-w-[1360px] fixed z-[5000] top-6 md:top-10 inset-x-0 mx-auto px-5 sm:px-10",
          className,
        )}
      >
        <div
          data-intro-nav-surface
          className="flex items-center justify-between gap-2 py-3 px-4 md:gap-4 md:px-6 rounded-3xl"
          style={{
            backdropFilter: "blur(16px) saturate(180%)",
            backgroundColor: "rgba(17, 25, 40, 0.75)",
            border: "1px solid rgba(255, 255, 255, 0.125)",
            boxShadow:
              "0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)",
          }}
        >
          {/* Logo + name */}
          <Link
            data-intro-destination
            href="/"
            prefetch={false}
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2 shrink-0"
          >
            <TioLogo className="block shrink-0" />
            <span className="nav-brand block whitespace-nowrap text-white font-semibold text-sm leading-none md:text-base md:leading-none">
              {TIO_NAME}
            </span>
          </Link>

          {/* Nav links (desktop) */}
          <div className="hidden md:flex items-center justify-center gap-1 lg:gap-4 xl:gap-6 relative">
            {/* Hop indicator track — a fixed 32px band, centered on the row */}
            <div data-intro-nav-item className="absolute top-1/2 left-0 right-0 h-8 -translate-y-1/2 pointer-events-none">
              {/* The ball/pill itself */}
              <motion.span
                className={cn("absolute rounded-full", activeIdx < 0 && "invisible")}
                style={{
                  background: indicatorGradient,
                  left: dLeft,
                  top: dTop,
                  width: dWidth,
                  height: dHeight,
                  y: dY,
                }}
              />
            </div>

            {navItems.map((navItem: any, idx: number) => {
              const id = sectionIdFromLink(navItem.link);
              const isActive = activeId === id;
              const isHighlighted = resolvedTheme === "light" ? isActive && settledId === id : isActive;
              return (
                <Link
                  key={`link=${idx}`}
                  data-intro-nav-item
                  style={{ "--nav-entry-index": idx } as React.CSSProperties}
                  ref={(el) => {
                    desktopItemRefs.current[idx] = el;
                  }}
                  href={navItem.link}
                  aria-current={isActive ? "page" : undefined}
                  prefetch={false}
                  onClick={(e) => handleNavClick(e, navItem.link)}
                  className={cn(
                    "nav-link relative z-10 px-3 py-1.5 rounded-full text-sm transition-colors !cursor-pointer",
                    isHighlighted
                      ? "nav-highlighted text-white font-medium"
                      : "text-neutral-300 hover:text-white",
                  )}
                >
                  {navItem.name}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            data-intro-nav-item
            style={{ "--nav-entry-index": navItems.length } as React.CSSProperties}
            onClick={toggleTheme}
            aria-label={themeReady && resolvedTheme === "light" ? "Aktifkan tema gelap" : "Aktifkan tema terang"}
            title={themeReady && resolvedTheme === "light" ? "Tema gelap" : "Tema terang"}
            className="theme-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-[transform,background-color,color] duration-300 hover:bg-white/10 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <IoSunnyOutline
                aria-hidden="true"
                size={20}
                className={cn(
                  "absolute transition-all duration-300 ease-out",
                  themeReady && resolvedTheme === "light" ? "-rotate-90 opacity-0" : "rotate-0 opacity-100",
                )}
              />
              <IoMoonOutline
                aria-hidden="true"
                size={20}
                className={cn(
                  "absolute transition-all duration-300 ease-out",
                  themeReady && resolvedTheme === "light" ? "rotate-0 opacity-100" : "rotate-90 opacity-0",
                )}
              />
            </span>
          </button>
          <Link
            data-intro-nav-item
            style={{ "--nav-entry-index": navItems.length + 1 } as React.CSSProperties}
            href="https://wa.me/6288972061745"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi lewat WhatsApp"
            title="Hubungi lewat WhatsApp"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1da851] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
          >
            <FaWhatsapp aria-hidden="true" size={20} />
          </Link>
          </div>

        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        data-intro-nav-item
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-[5000] mx-auto max-w-md rounded-[1.5rem] border border-white/10 bg-[#0b142a]/95 p-1.5 backdrop-blur-xl md:hidden"
      >
        <div className="flex items-stretch">
          {navItems.map((navItem) => {
            const id = sectionIdFromLink(navItem.link);
            const isActive = activeId === id;
            const Icon = mobileIcons[id] ?? FiArrowUpRight;

            return (
              <Link
                key={navItem.link}
                href={navItem.link}
                prefetch={false}
                onClick={(event) => handleNavClick(event, navItem.link)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400",
                  isActive ? "nav-highlighted text-white" : "text-slate-400 hover:text-white",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-900"
                    transition={{ type: "spring", stiffness: 420, damping: 35 }}
                  />
                )}
                <Icon aria-hidden="true" className="relative h-[18px] w-[18px]" />
                <span className="relative truncate">{navItem.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
