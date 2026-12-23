"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { signatureExperiences } from "@/data/experiences";

export function SignatureExperiencesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = signatureExperiences[activeIndex];

  return (
    <section
      className="flex flex-col justify-center bg-linen py-16 lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="experiences-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive Category Controls + Active Description */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2
              id="experiences-heading"
              className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] text-ink"
            >
              Celebrations, Composed.
            </h2>

            <div
              role="tablist"
              aria-label="Wedding experience categories"
              className="mt-8 flex flex-col border-t border-ink/15"
            >
              {signatureExperiences.map((exp, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={exp.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-baseline justify-between border-b border-ink/15 py-3.5 text-left transition-colors ${
                      isActive
                        ? "text-oxblood"
                        : "text-ink/55 hover:text-ink"
                    }`}
                  >
                    <span className="font-serif text-xl md:text-2xl">
                      {exp.title}
                    </span>
                    <span className="nav-label text-[10px]">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 max-w-md text-sm leading-relaxed text-ink/80 md:text-base"
            >
              {active.description}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Right: Single Dominant Photograph with Clean Mask Wipe */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/3] max-h-[68svh] w-full overflow-hidden bg-porcelain">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
