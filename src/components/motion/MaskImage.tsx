"use client";

import { useRef, useEffect } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MaskImageProps extends Omit<ImageProps, "className"> {
  containerClassName?: string;
  imageClassName?: string;
  parallax?: boolean;
}

export function MaskImage({
  containerClassName = "",
  imageClassName = "",
  parallax = false,
  alt,
  ...props
}: MaskImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const imgWrap = imgWrapRef.current;
    if (!container || !imgWrap) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container,
        { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.85 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          imgWrap,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${containerClassName}`}>
      <div ref={imgWrapRef} className="relative h-full w-full">
        <Image
          alt={alt}
          className={`object-cover transition-transform duration-700 ease-out ${imageClassName}`}
          {...props}
        />
      </div>
    </div>
  );
}
