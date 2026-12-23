"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/data/faqs";

interface FaqSectionProps {
  background?: "porcelain" | "linen";
  compact?: boolean;
}

export function FaqSection({
  background = "linen",
  compact = false,
}: FaqSectionProps) {
  const displayedFaqs = compact ? faqs.slice(0, 4) : faqs;
  const [openId, setOpenId] = useState<string | null>(
    displayedFaqs[0]?.id ?? null
  );

  const bgClass = background === "linen" ? "bg-linen" : "bg-porcelain";

  return (
    <section
      className={`${bgClass} ${
        compact
          ? "flex flex-col justify-center py-16 lg:h-svh lg:py-0 lg:pt-16"
          : "py-20 md:py-28"
      }`}
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] text-ink"
          >
            A Few Things to Know.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/75">
            Key details on timelines, planning fees, and how we work with each
            couple.
          </p>
          {compact && (
            <div className="mt-7">
              <Link
                href="/contact#faq-heading"
                className="nav-label inline-block border-b border-ink/40 pb-1 text-ink transition-colors hover:border-oxblood hover:text-oxblood"
              >
                View All Questions
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-ink/15">
            {displayedFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-oxblood"
                  >
                    <span className="font-serif text-lg leading-snug text-ink md:text-xl">
                      {faq.question}
                    </span>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center text-ink/70"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-ink/80">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
