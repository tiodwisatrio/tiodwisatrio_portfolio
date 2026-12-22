import { memo } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { HeroCubes } from "./ui/HeroCubes";
import { LogoIntro } from "./ui/LogoIntro";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const introSettleStyles = `
  @media (max-width: 639px) and (prefers-reduced-motion: no-preference) {
    body:not(:has(:focus-visible)):has([data-site-intro]:not([hidden])) [data-intro-hero-content] {
      animation: hero-settle .72s cubic-bezier(.22, .76, .24, 1) var(--intro-end) both;
    }
  }
  @keyframes hero-settle {
    from { top: 2rem; }
    to { top: 0; }
  }
`;

const Hero = memo(() => {
  return (
    <div className="relative flex min-h-svh flex-col justify-center pt-24 pb-24 sm:pt-32 sm:pb-0" id="home">
      <style>{introSettleStyles}</style>
      <HeroCubes />

      <div data-intro-hero-content className="relative flex justify-center sm:my-16">
        <LogoIntro />
        <div className="relative z-10 flex w-full max-w-[89vw] flex-col items-center justify-center text-white sm:w-auto lg:max-w-[90vw] xl:max-w-[80vw]">
          <p className="w-full max-w-96 text-center text-[10px] uppercase tracking-widest text-blue-100 sm:w-auto sm:text-xs">
            A Fullstack Web Developer based in Indonesia.
          </p>
          <div className="grid w-full max-w-full justify-items-center sm:w-fit">
            <TextGenerateEffect
              words="From Planning To Launching"
              breakAfter={1}
              highlightWord="Launching"
              className="w-full whitespace-nowrap text-center text-[clamp(2rem,10.5vw,9rem)] leading-[1.05]"
            />

            <p className="mb-4 mt-2 w-0 min-w-full text-center text-sm leading-relaxed [text-wrap:balance] sm:text-base md:text-lg md:tracking-wider lg:text-2xl">
              Building digital experiences that solve real problems and help
              businesses grow, combining thoughtful design, reliable development,
              and attention to detail at every step.
            </p>
          </div>

          <div className="mt-7 grid w-full grid-cols-1 items-stretch gap-3 sm:mt-10 sm:max-w-md sm:grid-cols-2 sm:gap-4">
            <a
              href="/projects"
              onClick={(event) => {
                const section = document.getElementById("projects");
                if (!section) return;
                event.preventDefault();
                section.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.pushState(null, "", "/projects");
              }}
              className="group relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-br from-blue-950 via-blue-700 to-blue-900 px-4 text-sm font-semibold text-white shadow-lg transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-reduce:transform-none sm:min-h-16 sm:gap-4 sm:px-6"
            >
              <span className="whitespace-nowrap">Explore Projects</span>
              <FaArrowRight aria-hidden="true" className="-rotate-45 shrink-0 text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" />
            </a>
            <a
              href="/contact"
              onClick={(event) => {
                const section = document.querySelector("section#contact");
                if (!section) return;
                event.preventDefault();
                section.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.pushState(null, "", "/contact");
              }}
              className="group relative inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-blue-400/35 bg-[#080f2b]/80 px-4 text-sm font-semibold text-blue-100 transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-blue-400/70 hover:bg-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-reduce:transform-none sm:min-h-16 sm:gap-4 sm:px-6"
            >
              <span className="whitespace-nowrap">Start a project</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});

Hero.displayName = "Hero";

export default Hero;
