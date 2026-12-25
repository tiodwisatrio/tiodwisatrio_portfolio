"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  IoArrowForwardOutline, IoBarChartOutline, IoCalendarOutline,
  IoChatbubblesOutline, IoCheckmarkOutline, IoCodeSlashOutline, IoColorPaletteOutline,
  IoDesktopOutline, IoDocumentTextOutline,
  IoLayersOutline, IoRocketOutline, IoBagOutline,
} from "react-icons/io5";

const card = "rounded-3xl border border-white/[0.1] bg-[#04071d]";

const solutions = [
  { icon: IoDesktopOutline, label: "Profil Bisnis" },
  { icon: IoBagOutline, label: "Toko Online" },
  { icon: IoCalendarOutline, label: "Sistem Reservasi" },
  { icon: IoLayersOutline, label: "Sistem Kustom" },
];

const steps = [
  { icon: IoChatbubblesOutline, title: "01. Diskusi", text: "Membahas kebutuhan dan tujuan bisnis Anda." },
  { icon: IoColorPaletteOutline, title: "02. Rancang", text: "Menyusun rancangan sesuai kebutuhan Anda." },
  { icon: IoCodeSlashOutline, title: "03. Bangun", text: "Membangun dan menguji situs atau sistem Anda." },
  { icon: IoRocketOutline, title: "04. Peluncuran", text: "Menyiapkan situs atau sistem untuk digunakan." },
];

export default function Grid() {
  const { resolvedTheme } = useTheme();
  const [themeReady, setThemeReady] = useState(false);
  useEffect(() => setThemeReady(true), []);

  const dashboardImage = themeReady && resolvedTheme === "light"
    ? "/dashboard_tio_light.webp"
    : "/dashboard_tiodev.webp";
  const reduceMotion = useReducedMotion();
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.16 } },
  };
  const itemVariant: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] } },
  };
  const reveal = {
    variants: container,
    initial: reduceMotion ? false as const : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
  };

  return (
    <section id="about" aria-label="Tentang Tio" className="pt-4 pb-10 md:pt-8 md:pb-20">
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <motion.article {...reveal} className={`${card} overflow-hidden lg:col-span-8`}>
          <div className="flex h-full flex-col gap-8 p-6 sm:p-8 xl:flex-row xl:items-center xl:pr-0">
            <div className="shrink-0 xl:w-[32%]">
              <motion.h2 variants={itemVariant} className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl xl:text-4xl">Kerja lebih rapi.<br /><span className="text-[#70a8ff]">Bisnis lebih siap.</span></motion.h2>
              <motion.p variants={itemVariant} className="mt-5 text-sm leading-relaxed text-white-200 sm:text-base">Jasa pembuatan website dan sistem untuk membantu Anda melayani pelanggan dan mengelola bisnis.</motion.p>
              <ul className="mt-6 space-y-3 pt-6 text-sm text-blue-100 sm:text-base">
                {["Sesuai kebutuhan bisnis", "Mudah digunakan", "Membantu pekerjaan lebih rapi"].map((item) => (
                  <motion.li variants={itemVariant} key={item} className="flex items-center gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10132e] text-blue-400"><IoCheckmarkOutline aria-hidden="true" /></span>{item}</motion.li>
                ))}
              </ul>
            </div>
            <motion.div variants={itemVariant} className="min-w-0 flex-1 overflow-hidden rounded-xl border border-white/[0.1] bg-black-100">
              <Image src={dashboardImage} alt="Contoh tampilan pengelolaan bisnis TioDev" width={1200} height={800} className="h-auto w-full" sizes="(min-width: 1280px) 520px, (min-width: 1024px) 60vw, 90vw" />
            </motion.div>
          </div>
        </motion.article>

        <div className="grid gap-4 lg:col-span-4">
          <motion.article {...reveal} className={`${card} flex flex-col items-center gap-5 overflow-hidden p-6 sm:flex-row lg:flex-col xl:flex-row`}>
            <motion.div variants={itemVariant} className="order-last -mb-6 h-60 w-40 shrink-0 self-center sm:order-first sm:self-end lg:order-last lg:self-center xl:order-first xl:self-end">
              <Image src="/profile_tio.webp" alt="Tio Dwi Satrio" width={1024} height={1536} sizes="160px" className="h-full w-full object-contain object-bottom" />
            </motion.div>
            <div className="sm:self-end sm:border-l sm:border-white/[0.1] sm:pl-5 lg:self-auto lg:border-0 lg:pl-0 xl:self-end xl:border-l xl:pl-5">
              <motion.h2 variants={itemVariant} className="text-xl font-bold tracking-tight sm:text-2xl">Tio Dwi Satrio</motion.h2>
              
              <motion.p variants={itemVariant} className="mt-3 text-sm leading-relaxed text-white-200 sm:text-base">Saya membantu pemilik bisnis membuat situs web dan sistem yang sesuai dengan cara bisnis mereka bekerja.</motion.p>
            </div>
          </motion.article>
          <motion.article {...reveal} className={`${card} p-6`}>
            <motion.h2 variants={itemVariant} className="text-xl font-bold tracking-tight sm:text-2xl">Sesuai kebutuhan bisnis Anda.</motion.h2>
            <motion.p variants={itemVariant} className="mt-2 text-sm leading-relaxed text-white-200">Dari memperkenalkan bisnis hingga memudahkan pemesanan dan pengelolaan.</motion.p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
              {solutions.map(({ icon: Icon, label }) => <motion.div variants={itemVariant} key={label} className="flex items-center min-w-0 gap-2 rounded-xl border border-white/[0.1] bg-[#10132e] p-3 text-xs font-semibold sm:gap-3 sm:text-sm"><Icon className="h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />{label}</motion.div>)}
            </div>
          </motion.article>
        </div>

        <div className="grid gap-4 lg:col-span-6">
          <motion.article {...reveal} className={`${card} flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7 lg:flex-col lg:items-stretch xl:flex-row xl:items-center`}>
            <div><motion.h2 variants={itemVariant} className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">Proses lebih efisien.<br />Bisnis berkembang.</motion.h2><motion.p variants={itemVariant} className="mt-3 max-w-sm text-sm leading-relaxed text-white-200">Kelola data dan pekerjaan rutin dalam satu sistem yang lebih mudah digunakan.</motion.p></div>
            <div className="flex w-full min-w-0 items-start justify-center text-center sm:w-auto sm:shrink-0 sm:gap-2 lg:w-full xl:w-auto">
              {[{ icon: IoDocumentTextOutline, label: "Proses Manual" }, { icon: IoDesktopOutline, label: "Sistem Digital" }, { icon: IoBarChartOutline, label: "Bisnis Berkembang" }].map(({ icon: Icon, label }, index) => <motion.div variants={itemVariant} key={label} className="flex min-w-0 flex-1 items-start sm:flex-none sm:gap-2">{index > 0 && <IoArrowForwardOutline className="mt-5 w-3 shrink-0 text-slate-400 sm:w-4" aria-hidden="true" />}<div className="min-w-0 flex-1 sm:w-20 sm:flex-none"><div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl border text-blue-400 ${index === 1 ? "digital-system-highlight border-blue-500 bg-blue-950" : "border-white/[0.1] bg-[#10132e]"}`}><Icon className="h-6 w-6" aria-hidden="true" /></div><motion.p variants={itemVariant} className="mt-2 text-[11px] leading-tight text-blue-100 sm:text-xs">{label}</motion.p></div></motion.div>)}
            </div>
          </motion.article>
          <motion.article {...reveal} className={`${card} flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8 lg:flex-col lg:items-stretch xl:flex-row xl:items-center`}>
            <div><motion.h2 variants={itemVariant} className="text-xl font-bold tracking-tight sm:text-2xl">Punya rencana untuk bisnis Anda?</motion.h2><motion.p variants={itemVariant} className="mt-2 max-w-md text-sm leading-relaxed text-blue-100">Ceritakan kebutuhan Anda. Mari diskusikan langkah selanjutnya.</motion.p></div>
            <motion.a variants={itemVariant} href="https://wa.me/6288972061745" target="_blank" rel="noopener noreferrer" className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-blue-400/35 bg-gradient-to-br from-blue-950 via-blue-700 to-blue-900 px-6 py-3 text-sm font-semibold text-white transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 motion-reduce:transform-none">Hubungi via WhatsApp <IoArrowForwardOutline aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" /></motion.a>
          </motion.article>
        </div>
        <motion.article {...reveal} className={`${card} p-6 sm:p-8 lg:col-span-6`}>
          <motion.h2 variants={itemVariant} className="text-xl font-bold tracking-tight sm:text-2xl">Dari diskusi hingga implementasi.</motion.h2>
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }) => <motion.div variants={itemVariant} key={title}><div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.1] bg-[#10132e]"><Icon className="h-7 w-7 text-blue-400" aria-hidden="true" /></div><h3 className="mt-4 text-sm font-bold">{title}</h3><motion.p variants={itemVariant} className="mt-2 text-sm leading-relaxed text-white-200">{text}</motion.p></motion.div>)}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
