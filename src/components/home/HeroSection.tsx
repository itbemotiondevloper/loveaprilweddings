"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const frame = frameRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;
    if (!section || !pinEl || !frame || !text || !overlay) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=130%",
            scrub: 0.8,
            pin: pinEl,
            anticipatePin: 1,
          },
        });

        // 0–20%: Full-screen hold
        tl.to({}, { duration: 0.2 })
          // 20–55%: Contract into framed editorial composition
          .to(
            frame,
            {
              width: "46vw",
              height: "72svh",
              right: "4vw",
              top: "16svh",
              duration: 0.35,
              ease: "power2.inOut",
            },
            0.2
          )
          .to(overlay, { opacity: 0, duration: 0.25 }, 0.2)
          // 55–80%: Expose editorial porcelain typography on the left
          .fromTo(
            text,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
            0.5
          )
          // 80–100%: Settle
          .to({}, { duration: 0.2 });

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
      className="relative min-h-svh bg-porcelain text-charcoal"
      aria-labelledby="hero-heading"
    >
      <div ref={pinRef} className="relative h-svh min-h-[600px] w-full overflow-hidden">
        {/* Transforming Photographic Frame */}
        <div
          ref={frameRef}
          className="absolute top-0 right-0 h-full w-full overflow-hidden bg-charcoal"
        >
          <Image
            src="/images/hero/palace-courtyard-hero-hd.jpg"
            alt="Luxury Indian wedding ceremony entrance through a floral-lined heritage palace pathway"
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-charcoal/30"
            aria-hidden="true"
          />
        </div>

        {/* Mobile & Initial Overlay Headline */}
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-12 text-porcelain lg:hidden">
          <h1 className="font-display text-[clamp(2.75rem,8vw,4.5rem)] leading-[0.98]">
            Love, in its most <br />
            <span className="italic">Extraordinary</span> form.
          </h1>
          <div className="mt-6">
            <Link
              href="/contact"
              className="nav-label inline-block border border-porcelain/70 bg-charcoal/30 px-6 py-3 text-porcelain backdrop-blur-xs"
            >
              Begin Your Story
            </Link>
          </div>
        </div>

        {/* Desktop Scroll-Revealed Editorial Composition */}
        <div
          ref={textRef}
          className="relative z-10 hidden h-full max-w-[1440px] items-center px-12 lg:mx-auto lg:flex lg:opacity-0"
        >
          <div className="max-w-[42vw]">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.75rem,5.5vw,6.25rem)] leading-[0.96] text-charcoal"
            >
              Love, in its most <br />
              <span className="italic text-oxblood">Extraordinary</span> form.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/75">
              A Wedding in Motion — bespoke celebrations curated with
              architectural poise, cultural depth, and quiet personal attention.
            </p>
            <div className="mt-9 flex items-center gap-8">
              <Link
                href="/contact"
                className="nav-label border border-charcoal px-7 py-3.5 text-charcoal transition-colors duration-300 hover:border-oxblood hover:bg-oxblood hover:text-porcelain"
              >
                Begin Your Story
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          aria-hidden="true"
        >


        </div>
      </div>
    </section>
  );
}
