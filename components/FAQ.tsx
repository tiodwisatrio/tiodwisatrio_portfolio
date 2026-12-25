"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IoAddOutline, IoRemoveOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { faqs } from "@/data/faqs";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const toggle = (index: number) =>
    setOpenIndex((current) => (current === index ? null : index));

  return (
    <section id="faq" aria-labelledby="faq-title" className="faq-section py-10 md:py-20">
      <div className="faq-shell rounded-[2rem] border border-white/10 bg-black-100 p-6 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col justify-between gap-10">
            <motion.h2
              id="faq-title"
              className="max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              Pertanyaan yang <span className="faq-accent text-blue-500">sering ditanyakan.</span>
            </motion.h2>
            <motion.div
              className="max-w-md"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="faq-description text-sm leading-relaxed text-white-200 sm:text-base">
                Beberapa hal yang mungkin ingin Anda ketahui sebelum memulai project. Saya siap membantu dengan jawaban yang cepat dan jelas.
              </p>
              <a
                href="#contact"
                className="faq-contact group relative mt-6 inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-br from-blue-950 via-blue-700 to-blue-900 px-6 text-sm font-semibold text-white transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-reduce:transform-none"
              >
                <span className="whitespace-nowrap">Hubungi Saya</span>
                <FaArrowRight aria-hidden="true" className="-rotate-45 shrink-0 text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" />
              </a>
            </motion.div>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-question-${index}`;
              const panelId = `faq-answer-${index}`;

              return (
                <motion.div
                  key={question}
                  className={cn(
                    "faq-item rounded-2xl border bg-[#04071d] transition-colors duration-300",
                    isOpen ? "border-blue-400/25" : "border-white/10"
                  )}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: reduceMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left text-[15px] font-medium sm:px-6 sm:text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                    >
                      <span>{question}</span>
                      <span className="faq-icon relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-400">
                        <IoAddOutline
                          aria-hidden="true"
                          className={cn(
                            "absolute h-5 w-5 transition-all duration-300 ease-out",
                            isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                          )}
                        />
                        <IoRemoveOutline
                          aria-hidden="true"
                          className={cn(
                            "absolute h-5 w-5 transition-all duration-300 ease-out",
                            isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                          )}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="faq-answer px-5 pb-6 pr-16 text-sm leading-relaxed text-white-200 sm:px-6 sm:pr-20 sm:text-[15px]">
                          {answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
