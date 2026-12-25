"use client";

import { Fragment, type AnimationEvent, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { TioLogo, TIO_NAME } from "./TioLogo";
import { TioSignature } from "./TioSignature";
import styles from "./LogoIntro.module.css";

export function LogoIntro() {
  const pathname = usePathname();
  const isHomeRoute = pathname === "/";
  const introRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const stopTracking = useRef<() => void>(() => {});
  const unlockIntroScroll = useRef<() => void>(() => {});

  useEffect(() => {
    const intro = introRef.current;
    if (!intro) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    let locked = false;

    const unlockScroll = () => {
      if (!locked) return;
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      locked = false;
    };
    unlockIntroScroll.current = unlockScroll;
    const dismiss = () => {
      intro.hidden = true;
      unlockScroll();
      stopTracking.current();
      document.removeEventListener("focusin", dismissOnKeyboardFocus);
    };
    const dismissOnKeyboardFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) {
        dismiss();
      }
    };

    if (!isHomeRoute || window.location.hash ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dismiss();
    } else {
      const previousScrollBehavior = root.style.getPropertyValue("scroll-behavior");
      const previousScrollPriority = root.style.getPropertyPriority("scroll-behavior");
      root.style.setProperty("scroll-behavior", "auto", "important");
      window.scrollTo(0, 0);
      if (previousScrollBehavior) {
        root.style.setProperty("scroll-behavior", previousScrollBehavior, previousScrollPriority);
      } else {
        root.style.removeProperty("scroll-behavior");
      }
      const scrollbarWidth = window.innerWidth - root.clientWidth;
      if (scrollbarWidth > 0) {
        root.style.paddingRight = `${parseFloat(getComputedStyle(root).paddingRight) + scrollbarWidth}px`;
      }
      root.style.overflow = "hidden";
      locked = true;
      document.addEventListener("focusin", dismissOnKeyboardFocus);
    }
    return () => {
      unlockScroll();
      document.removeEventListener("focusin", dismissOnKeyboardFocus);
      stopTracking.current();
    };
  }, [isHomeRoute]);

  function startFlight(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    const intro = introRef.current;
    const stage = stageRef.current;
    const lockup = lockupRef.current;
    const destination = document.querySelector<HTMLElement>(
      "[data-intro-destination]",
    );
    if (!intro || !stage || !lockup || !destination) return;

    const align = () => {
      const from = stage.getBoundingClientRect();
      const to = destination.getBoundingClientRect();
      const lockupWidth = parseFloat(getComputedStyle(lockup).width);
      if (!from.width || !to.width || !lockupWidth || !destination.isConnected) {
        delete intro.dataset.docking;
        return;
      }

      intro.style.setProperty(
        "--dock-x",
        `${to.x + to.width / 2 - from.x - from.width / 2}px`,
      );
      intro.style.setProperty(
        "--dock-y",
        `${to.y + to.height / 2 - from.y - from.height / 2}px`,
      );
      intro.style.setProperty("--dock-scale", String(to.width / lockupWidth));
      intro.dataset.docking = "";
    };

    stopTracking.current();
    align();
    window.addEventListener("resize", align);
    stopTracking.current = () => {
      window.removeEventListener("resize", align);
      delete intro.dataset.docking;
    };
  }

  if (!isHomeRoute) return null;

  return (
    <div
      ref={introRef}
      className={styles.intro}
      data-site-intro
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          unlockIntroScroll.current();
        }
      }}
    >
      <div ref={stageRef} className={styles.stage}>
        <div
          className={styles.flight}
          onAnimationStart={startFlight}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) stopTracking.current();
          }}
        >
          <div className={styles.mark}>
            <div ref={lockupRef} className={styles.lockup}>
              <div className={styles.symbol}>
                <TioLogo className={styles.badge} />
                <TioSignature />
              </div>
              <div className={styles.wordmark}>
                {TIO_NAME.split(" ").map((word, index) => (
                  <Fragment key={word}>
                    {index > 0 && " "}
                    <span className={styles.wordWindow}>
                      <span
                        className={styles.word}
                        style={{
                          animationDelay: `calc(var(--word-start) + var(--word-stagger) * ${index})`,
                        }}
                      >
                        {word}
                      </span>
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
