"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useScroll,
  useMotionValueEvent,
  type Easing,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { TioLogo, TIO_NAME } from "./TioLogo";
import { FiArrowUpRight, FiGrid, FiHome, FiLayers, FiMail, FiUser } from "react-icons/fi";
import type { IconType } from "react-icons";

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
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(true);
  const [activeId, setActiveId] = useState("home");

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
  // While a click-triggered smooth scroll is in flight, ignore the
  // observer's transient readings of sections it scrolls past — the
  // clicked target should stay active instead of "passing through" them.
  const suppressObserverRef = useRef(false);

  useEffect(() => {
    if (!document.getElementById("home") && window.location.pathname.startsWith("/projects/")) {
      setActiveId("projects");
    }
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    setVisible(true);
  });

  // Track which section is currently centered in the viewport so the
  // nav indicator follows scroll position, not just clicks. Several
  // sections are lazy-loaded (dynamic import, ssr:false) and may not exist
  // in the DOM yet on mount, so keep retrying via MutationObserver until
  // every section has been found at least once.
  useEffect(() => {
    let intersectionObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const trySetup = () => {
      const sections = navItems
        .map((item) => document.getElementById(sectionIdFromLink(item.link)))
        .filter((el): el is HTMLElement => Boolean(el));

      if (sections.length === 0) return false;

      intersectionObserver?.disconnect();
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !suppressObserverRef.current) {
              setActiveId(entry.target.id);
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      sections.forEach((section) => intersectionObserver!.observe(section));
      return sections.length === navItems.length;
    };

    if (!trySetup()) {
      mutationObserver = new MutationObserver(() => {
        if (trySetup()) mutationObserver?.disconnect();
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      intersectionObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [navItems]);

  // Reset the suppression flag once scrolling has actually stopped.
  // A fixed timeout can't know how long a given scroll distance will take,
  // so instead debounce the native "scroll" event — the flag clears only
  // once no scroll activity has happened for 150ms — with "scrollend" as
  // a faster path where the browser supports it.
  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    const clearSuppress = () => {
      suppressObserverRef.current = false;
    };
    const handleScroll = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(clearSuppress, 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", clearSuppress);
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", clearSuppress);
    };
  }, []);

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
    suppressObserverRef.current = true;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", link);
    setActiveId(id);
    // Last-resort safety net: if the target was already fully in view,
    // scrollIntoView triggers no scroll at all, so neither the "scroll"
    // debounce nor "scrollend" would ever fire to clear the flag.
    setTimeout(() => {
      suppressObserverRef.current = false;
    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "flex flex-col w-full max-w-4xl fixed z-[5000] top-6 md:top-10 inset-x-0 mx-auto px-4 md:px-6",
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
            <span className="block whitespace-nowrap text-white font-semibold text-sm leading-none md:text-base md:leading-none">
              {TIO_NAME}
            </span>
          </Link>

          {/* Nav links (desktop) */}
          <div className="hidden md:flex items-center justify-center gap-1 relative">
            {/* Hop indicator track — a fixed 32px band, centered on the row */}
            <div data-intro-nav-item className="absolute top-1/2 left-0 right-0 h-8 -translate-y-1/2 pointer-events-none">
              {/* The ball/pill itself */}
              <motion.span
                className="absolute rounded-full"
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
              return (
                <Link
                  key={`link=${idx}`}
                  data-intro-nav-item
                  style={{ "--nav-entry-index": idx } as React.CSSProperties}
                  ref={(el) => {
                    desktopItemRefs.current[idx] = el;
                  }}
                  href={navItem.link}
                  prefetch={false}
                  onClick={(e) => handleNavClick(e, navItem.link)}
                  className={cn(
                    "relative z-10 px-3 py-1.5 rounded-full text-sm transition-colors !cursor-pointer",
                    isActive
                      ? "text-white font-medium"
                      : "text-neutral-300 hover:text-white",
                  )}
                >
                  {navItem.name}
                </Link>
              );
            })}
          </div>

          {/* CTA button (desktop) */}
          <Link
            data-intro-nav-item
            style={{ "--nav-entry-index": navItems.length } as React.CSSProperties}
            href="https://wa.me/6288972061745"
            target="_blank"
            rel="noopener noreferrer"
            className="block shrink-0 rounded-full px-3 py-2 text-xs md:px-5 md:py-2.5 md:text-sm font-semibold text-white shadow-lg transition-opacity duration-300 hover:opacity-80 bg-gradient-to-br from-blue-950 via-blue-700 to-blue-900"
          >
            Let&apos;s Discuss
          </Link>

        </div>
      </motion.div>

      <nav
        aria-label="Mobile navigation"
        data-intro-nav-item
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-[5000] mx-auto max-w-md rounded-[1.5rem] border border-white/10 bg-[#0b142a]/95 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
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
                  "relative flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400",
                  isActive ? "text-white" : "text-slate-400 hover:text-white",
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
