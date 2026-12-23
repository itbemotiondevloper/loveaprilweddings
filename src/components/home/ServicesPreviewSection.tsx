"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/data/services";

export function ServicesPreviewSection() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService =
    services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section
      className="flex flex-col justify-center bg-oxblood py-16 text-porcelain lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="experiences-index-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Index */}
        <div className="lg:col-span-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2
              id="experiences-index-heading"
              className="font-display text-[clamp(2rem,3.5vw,3rem)] text-porcelain"
            >
              The Experiences
            </h2>
            <Link
              href="/services"
              className="nav-label border-b border-porcelain/40 pb-1 text-porcelain/80 transition-colors hover:border-brass hover:text-brass"
            >
              All Services
            </Link>
          </div>

          <div className="border-t border-porcelain/15">
            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`flex w-full items-baseline justify-between border-b border-porcelain/15 py-3 text-left transition-colors ${
                    isActive
                      ? "text-brass"
                      : "text-porcelain/70 hover:text-porcelain"
                  }`}
                >
                  <span className="font-serif text-xl md:text-2xl">
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Dominant Photographic Canvas */}
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] max-h-[60svh] w-full overflow-hidden bg-charcoal">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-porcelain/80">
            {activeService.description}
          </p>
        </div>
      </div>
    </section>
  );
}
