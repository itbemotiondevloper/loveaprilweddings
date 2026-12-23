"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { destinationInspirations } from "@/data/destinations";

gsap.registerPlugin(ScrollTrigger);

export function DestinationsPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = destinationInspirations[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=240%",
          pin: pinEl,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextIndex = Math.min(
              destinationInspirations.length - 1,
              Math.floor(self.progress * destinationInspirations.length)
            );
            setActiveIndex((prev) => (prev !== nextIndex ? nextIndex : prev));
          },
        });

        return () => {
          trigger.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal text-porcelain lg:min-h-svh"
      aria-labelledby="destinations-stage-heading"
    >
      <div
        ref={pinRef}
        className="relative flex h-svh min-h-[600px] w-full flex-col justify-between overflow-hidden pt-24 pb-12 md:px-12"
      >
        {/* Full-bleed Photographic Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/40" />
          </motion.div>
        </AnimatePresence>

        {/* Top Row */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-baseline justify-between px-6 md:px-0">
          <h2
            id="destinations-stage-heading"
            className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-porcelain"
          >
            Destinations Without Boundaries
          </h2>
          <Link
            href="/destinations"
            className="nav-label hidden border-b border-porcelain/50 pb-1 text-porcelain transition-colors hover:border-brass hover:text-brass sm:inline-block"
          >
            Explore
          </Link>
        </div>

        {/* Bottom Selector */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-0">
          <p className="mb-5 max-w-md text-sm leading-relaxed text-porcelain/85 md:text-base">
            {active.description}
          </p>

          <div
            role="tablist"
            aria-label="Destination environments"
            className="grid grid-cols-2 gap-4 border-t border-porcelain/25 pt-5 md:grid-cols-4"
          >
            {destinationInspirations.map((dest, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={dest.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left transition-opacity ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <span className="font-serif block text-xl text-porcelain md:text-2xl">
                    {dest.title}
                  </span>
                  <span className="mt-1 block text-xs text-porcelain/70">
                    {dest.atmosphere}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
