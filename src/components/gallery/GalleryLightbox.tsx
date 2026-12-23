"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryItem } from "@/data/gallery";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso/95 p-6 text-ivory backdrop-blur-sm md:p-10"
        >
          <div className="flex items-center justify-between">
            <p className="eyebrow text-champagne">
              {current.category}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex h-[70vh] w-full max-w-5xl items-center justify-center">
            <Image
              src={current.image}
              alt={current.alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-t border-ivory/15 pt-4">
            <div>
              <h3 className="font-serif text-xl text-ivory md:text-2xl">
                {current.title}
              </h3>
              <p className="mt-0.5 text-xs text-ivory/65">{current.caption}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous photograph"
                className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next photograph"
                className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
