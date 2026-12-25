"use client";
import Image from "next/image";
import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div id="services" className="py-10 md:py-20 w-full">
      <motion.h1
        className="heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Layanan untuk <span className="text-blue-500">Bisnis Anda</span>
      </motion.h1>

      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {workExperience.map((card, index) => (
          <motion.div
            key={card.id}
            className="h-full min-w-0 md:col-span-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button
              //   random duration will be fun , I think , may be not
              duration={Math.floor(Math.random() * 10000) + 10000}
              borderRadius="1.75rem"
              containerClassName="h-full w-full"
              style={{
                //   add these two
                //   you can generate the color from here https://cssgradient.io/
                background: "rgb(4,7,29)",
                backgroundColor:
                  "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
                // add this border radius to make it more rounded so that the moving border is more realistic
                borderRadius: `calc(1.75rem* 0.96)`,
              }}
              // remove bg-white dark:bg-slate-900
              className="flex-1 w-full h-full min-w-0 text-black dark:text-white border-neutral-200 dark:border-slate-800 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
            >
              <div className="flex h-full w-full min-w-0 lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
                <Image
                  src={card.thumbnail}
                  alt=""
                  width={128}
                  height={128}
                  className="lg:w-32 md:w-20 w-16"
                  loading="lazy"
                />
                <div className="min-w-0 lg:ms-5">
                  <h1 className="text-start text-lg font-bold sm:text-xl md:text-2xl">
                    {card.title}
                  </h1>
                  <p className="mt-3 text-start text-sm font-semibold leading-relaxed text-white-100 sm:text-base">
                    {card.desc}
                  </p>
                </div>
              </div>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
