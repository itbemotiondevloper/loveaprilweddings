"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { galleryItems } from "@/data/gallery";
import { MaskImage } from "@/components/motion/MaskImage";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const exhibitionItems = [
  galleryItems[3], // traditional-mandap-ceremony (landscape)
  galleryItems[5], // couple-courtyard-moment (portrait)
  galleryItems[8], // bridal-embroidery-macro (detail)
  galleryItems[6], // mehendi-pastel-celebration (landscape)
  galleryItems[9], // beach-sunset-ceremony (wide)
];

export function GalleryPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!section || !pinEl || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollAmount = () =>
          -(track.scrollWidth - window.innerWidth + 96);

        const tween = gsap.to(track, {
          x: getScrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.abs(getScrollAmount())}`,
            scrub: 0.8,
            pin: pinEl,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => {
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-porcelain py-16 lg:min-h-svh lg:py-0"
      aria-labelledby="exhibition-heading"
    >
      <div
        ref={pinRef}
        className="flex h-full w-full flex-col justify-center overflow-hidden lg:h-svh lg:pt-16"
      >
      <div className="mx-auto mb-8 flex w-full max-w-[1440px] flex-col justify-between gap-4 px-6 md:flex-row md:items-end md:px-12">
        <div>
          <h2
            id="exhibition-heading"
            className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] text-charcoal"
          >
            A Collection of Celebrations.
          </h2>
          <p className="mt-1.5 text-[13px] text-charcoal/55">
            Concept imagery — curated editorial exhibition.
          </p>
        </div>

        <Link
          href="/gallery"
          className="nav-label self-start border-b border-charcoal/25 pb-1 text-charcoal/80 transition-colors hover:border-oxblood hover:text-oxblood md:self-auto"
        >
          View Gallery
        </Link>
      </div>

      {/* Horizontal Track on Desktop / Vertical Grid on Mobile */}
      <div
        ref={trackRef}
        className="grid grid-cols-1 gap-8 px-6 md:px-12 lg:flex lg:w-max lg:items-center lg:gap-14"
      >
        {exhibitionItems.map((item, idx) => {
          const sizeClass =
            idx === 0 || idx === 4
              ? "lg:w-[46vw] aspect-[16/10]"
              : idx === 1
              ? "lg:w-[26vw] aspect-[3/4]"
              : "lg:w-[30vw] aspect-[4/5]";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group shrink-0 text-left ${sizeClass}`}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <MaskImage
                src={item.image}
                alt={item.alt}
                fill
                containerClassName="h-full max-h-[58svh] w-full bg-parchment"
                imageClassName="group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
              <p className="font-serif mt-3 text-lg text-charcoal">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>

      <GalleryLightbox
        items={exhibitionItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
      </div>
    </section>
  );
}
