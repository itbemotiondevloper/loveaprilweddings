"use client";

import { useState } from "react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { MaskImage } from "@/components/motion/MaskImage";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section className="bg-porcelain pt-24 pb-8 md:pt-28">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 border-b border-ink/15 px-6 pb-6 md:flex-row md:items-end md:px-12">
          <div>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] text-ink">
              Love, in Every Frame.
            </h1>
            <p className="mt-2 text-xs text-ink/60">
              Concept imagery curated to illustrate our editorial aesthetic.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {galleryCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`nav-label px-3.5 py-1.5 text-[10px] transition-colors ${
                    isActive
                      ? "bg-oxblood text-porcelain"
                      : "border border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const aspectClass =
                item.aspect === "portrait"
                  ? "aspect-[3/4]"
                  : item.aspect === "wide"
                  ? "aspect-[16/10]"
                  : "aspect-[4/3]";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left"
                  aria-label={`View ${item.title} in full screen`}
                >
                  <MaskImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    containerClassName={`${aspectClass} w-full bg-linen`}
                    imageClassName="group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-lg text-ink">
                      {item.title}
                    </h2>
                    <span className="nav-label text-[10px] text-ink/55">
                      {item.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />

      <SiteFooter variant="compact" />
    </>
  );
}
