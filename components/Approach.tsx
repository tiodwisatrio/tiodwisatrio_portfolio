"use client";

import { useRef, useState, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { IoChatbubblesOutline, IoCodeSlashOutline, IoRocketOutline, IoConstructOutline } from "react-icons/io5";

const CanvasRevealEffect = dynamic(
  () => import("./ui/CanvasRevealEffect").then((module) => module.CanvasRevealEffect),
  { ssr: false },
);

const steps = [
  {
    title: "Perencanaan & Desain",
    description: "Kita bahas kebutuhan dan tujuan bisnis Anda, lalu saya siapkan rancangan website beserta fitur yang diperlukan.",
    icon: IoChatbubblesOutline,
    spotlightColors: [[219, 39, 119], [244, 114, 182]],
  },
  {
    title: "Pengembangan",
    description: "Saya membangun website sesuai rancangan dan memberi kabar progres, sehingga Anda bisa memberi masukan selama pengerjaan.",
    icon: IoCodeSlashOutline,
    spotlightColors: [[37, 99, 235], [96, 165, 250]],
  },
  {
    title: "Peluncuran",
    description: "Website diperiksa bersama dan disiapkan untuk diluncurkan setelah mendapat persetujuan Anda.",
    icon: IoRocketOutline,
    spotlightColors: [[124, 58, 237], [167, 139, 250]],
  },
  {
    title: "Pemeliharaan",
    description: "Setelah peluncuran, kita bisa membahas pembaruan dan pemeliharaan sesuai kebutuhan website Anda.",
    icon: IoConstructOutline,
    spotlightColors: [[5, 150, 105], [52, 211, 153]],
  },
];

function SpotlightCard({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const { resolvedTheme } = useTheme();
  const Icon = step.icon;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className="approach-card group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#04071d] p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none sm:p-7"
    >
      <div aria-hidden="true" className="approach-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {hovered && (
          <CanvasRevealEffect
            animationSpeed={3}
            colors={step.spotlightColors}
            blending={resolvedTheme === "light" ? "normal" : "additive"}
            dotSize={3}
            showGradient={false}
            containerClassName="!bg-transparent"
          />
        )}
      </div>
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between gap-4">
          <div className="approach-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Icon aria-hidden="true" className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">{index + 1}. {step.title}</h3>
          <p className="approach-description mt-3 max-w-md text-sm leading-relaxed text-white-200 sm:text-base">{step.description}</p>
        </div>
      </div>
    </article>
  );
}

export default function Approach() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="approach" className="w-full py-10 md:py-20">
      <motion.h2
        className="heading"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Proses <span className="text-blue-500">Kerja</span>
      </motion.h2>
      <ol className="mt-10 grid grid-cols-1 gap-6 md:mt-14 xl:grid-cols-4">
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            className="approach-step relative"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SpotlightCard step={step} index={index} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
