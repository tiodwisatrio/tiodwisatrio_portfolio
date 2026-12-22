import { memo } from "react";
import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./MagicButton";
import { HeroCubes } from "./ui/HeroCubes";
import { LogoIntro } from "./ui/LogoIntro";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { socialMedia } from "@/data";
import Image from "next/image";

const Hero = memo(() => {
  return (
    <div className="relative flex min-h-svh flex-col justify-center pt-24" id="home">
      <HeroCubes />

      <div className="flex justify-center relative my-16">
        <LogoIntro />
        <div className="relative z-10 max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center text-white">
          <p className="uppercase tracking-widest text-[10px] md:text-xs text-center text-blue-100 max-w-96">
            A Fullstack Web Developer based in Indonesia👨‍💻
          </p>
          <TextGenerateEffect
            words="Turning Coffee and Chaos Into Real-World Web Solutions"
            className="text-center text-[32px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi, I’m Tio — I turn messy ideas into functional web apps that
            actually work, from front-end details to back-end logic.
          </p>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
              window.history.pushState(null, "", "/projects");
            }}
          >
            <MagicButton
              title="Show my work"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
          {/* Social media icons below button */}
          <div className="flex items-center gap-4 mt-6">
            {socialMedia &&
              Array.isArray(socialMedia) &&
              socialMedia.length > 0 &&
              socialMedia.map((info) => (
                <a
                  key={info.id}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
                >
                  <Image
                    src={info.img}
                    alt="icons"
                    width={20}
                    height={20}
                    loading="lazy"
                  />
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
});

Hero.displayName = "Hero";

export default Hero;
