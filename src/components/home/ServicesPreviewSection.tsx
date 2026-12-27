"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";

export function ServicesPreviewSection() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService =
    services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section
      className="flex flex-col justify-center bg-oxblood py-16 text-white lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="experiences-index-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Index */}
        <div className="lg:col-span-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2
              id="experiences-index-heading"
              className="font-display text-[clamp(2rem,3.5vw,3rem)] text-white"
            >
              The Experiences
            </h2>
            <Link
              href="/services"
              className="nav-label border-b border-white/40 pb-1 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              All Services
            </Link>
          </div>

          <div className="border-t border-white/15">
            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`flex w-full items-baseline justify-between border-b border-white/15 py-3.5 text-left transition-colors ${
                    isActive
                      ? "text-white font-medium"
                      : "text-white/55 hover:text-white/85"
                  }`}
                >
                  <span
                    className={`font-serif text-xl md:text-2xl ${
                      isActive ? "italic" : ""
                    }`}
                  >
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Dominant Photographic Canvas (smooth crossfade, no black flash) */}
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] max-h-[60svh] w-full overflow-hidden bg-oxblood">
            {services.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    isActive
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-[1.02] opacity-0"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
          <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-white/85">
            {activeService.description}
          </p>
        </div>
      </div>
    </section>
  );
}
