"use client";

import { Fragment, type AnimationEvent, useEffect, useRef } from "react";
import { TioLogo, TIO_NAME } from "./TioLogo";
import { TioSignature } from "./TioSignature";
import styles from "./LogoIntro.module.css";

export function LogoIntro() {
  const introRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const stopTracking = useRef<() => void>(() => {});

  useEffect(() => {
    const intro = introRef.current;
    if (!intro) return;

    const dismiss = () => {
      intro.hidden = true;
      stopTracking.current();
      window.removeEventListener("scroll", dismissOnScroll);
      document.removeEventListener("focusin", dismissOnKeyboardFocus);
    };
    const dismissOnScroll = () => {
      if (window.scrollY >= 12) dismiss();
    };
    const dismissOnKeyboardFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) {
        dismiss();
      }
    };

    dismissOnScroll();
    if (!intro.hidden) {
      window.addEventListener("scroll", dismissOnScroll, { passive: true });
      document.addEventListener("focusin", dismissOnKeyboardFocus);
    }
    return () => {
      window.removeEventListener("scroll", dismissOnScroll);
      document.removeEventListener("focusin", dismissOnKeyboardFocus);
      stopTracking.current();
    };
  }, []);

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

  return (
    <div ref={introRef} className={styles.intro} data-site-intro aria-hidden="true">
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
