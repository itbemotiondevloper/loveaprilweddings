"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    title: "The Vision",
    caption: "Fabric swatches, botanical studies, and architectural moodboards.",
    image: "/images/services/planning-atelier-desk.jpg",
    alt: "Wedding planning atelier desk with floral references, silk swatches, and stationery",
  },
  {
    title: "The Creation",
    caption: "Sculptural florals, table styling, and spatial craftsmanship.",
    image: "/images/services/floral-installation.jpg",
    alt: "Ivory rose and jasmine floral installation with draped cream fabric",
  },
  {
    title: "The Celebration",
    caption: "An immersive, candlelit evening brought effortlessly to life.",
    image: "/images/editorial/grand-reception-chandeliers.jpg",
    alt: "Completed luxury wedding reception with crystal chandeliers and candlelight",
  },
];

export function CreationJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const stage3Ref = useRef<HTMLDivElement>(null);
  const label1Ref = useRef<HTMLDivElement>(null);
  const label2Ref = useRef<HTMLDivElement>(null);
  const label3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=180%",
            scrub: 0.8,
            pin: pinEl,
            anticipatePin: 1,
          },
        });

        // Stage 1 -> Stage 2
        tl.to(label1Ref.current, { opacity: 0, y: -12, duration: 0.2 }, 0.25)
          .fromTo(
            stage2Ref.current,
            { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 0.35,
              ease: "power2.inOut",
            },
            0.25
          )
          .fromTo(
            label2Ref.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.2 },
            0.4
          )
          // Stage 2 -> Stage 3 (same clean full-bleed wipe)
          .to(label2Ref.current, { opacity: 0, y: -12, duration: 0.2 }, 0.65)
          .fromTo(
            stage3Ref.current,
            { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 0.35,
              ease: "power2.inOut",
            },
            0.65
          )
          .fromTo(
            label3Ref.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.2 },
            0.8
          );

        return () => {
          tl.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-parchment text-charcoal lg:min-h-svh"
      aria-labelledby="journey-heading"
    >
      {/* Desktop Pinned 3-Stage Scrubbed Canvas */}
      <div ref={pinRef} className="hidden h-svh w-full overflow-hidden lg:block">
        {/* Stage 1 Base */}
        <div className="absolute inset-0">
          <Image
            src={stages[0].image}
            alt={stages[0].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/35" />
        </div>

        {/* Stage 2 Masked */}
        <div ref={stage2Ref} className="absolute inset-0">
          <Image
            src={stages[1].image}
            alt={stages[1].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/35" />
        </div>

        {/* Stage 3 Masked & Expanding */}
        <div ref={stage3Ref} className="absolute inset-0">
          <Image
            src={stages[2].image}
            alt={stages[2].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>

        {/* Stage Typography Overlays */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-12 pb-16 text-porcelain">
          <div ref={label1Ref} className="max-w-xl">
            <h2
              id="journey-heading"
              className="font-display text-[clamp(3rem,5vw,5rem)] leading-[1.02]"
            >
              {stages[0].title}
            </h2>
            <p className="mt-3 text-base text-porcelain/85">
              {stages[0].caption}
            </p>
          </div>

          <div
            ref={label2Ref}
            className="absolute bottom-16 left-12 max-w-xl opacity-0"
          >
            <p className="font-display text-[clamp(3rem,5vw,5rem)] leading-[1.02]">
              {stages[1].title}
            </p>
            <p className="mt-3 text-base text-porcelain/85">
              {stages[1].caption}
            </p>
          </div>

          <div
            ref={label3Ref}
            className="absolute bottom-16 left-12 max-w-xl opacity-0"
          >
            <p className="font-display text-[clamp(3rem,5vw,5rem)] leading-[1.02]">
              {stages[2].title}
            </p>
            <p className="mt-3 text-base text-porcelain/85">
              {stages[2].caption}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Natural Sequence */}
      <div className="space-y-12 px-6 py-16 lg:hidden">
        <h2 className="font-display text-4xl text-charcoal">
          From Imagination to Celebration.
        </h2>
        {stages.map((stage) => (
          <div key={stage.title} className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={stage.image}
                alt={stage.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-serif text-2xl text-oxblood">{stage.title}</h3>
            <p className="text-sm text-charcoal/80">{stage.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
