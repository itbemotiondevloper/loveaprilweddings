import type { Metadata } from "next";
import Link from "next/link";
import { serviceChapters } from "@/data/services";
import { MaskImage } from "@/components/motion/MaskImage";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Pre-wedding, wedding, and post-wedding services by Love April Weddings—planning, décor, stationery, catering, entertainment, and keepsakes.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-porcelain pt-28 pb-12 md:pt-32">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 border-b border-charcoal/15 px-6 pb-10 md:flex-row md:items-end md:px-12">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-charcoal">
            Considered in Every Detail.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Planning services start at ₹5 lakh per wedding, depending on scope
            and scale. We undertake both individual functions and complete
            celebrations.
          </p>
        </div>
      </section>

      <div>
        {serviceChapters.map((chapter, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <article
              key={chapter.id}
              id={chapter.id}
              className={`scroll-mt-16 py-16 md:py-24 ${
                isEven ? "bg-porcelain" : "bg-parchment"
              }`}
            >
              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 md:px-12 lg:grid-cols-12">
                <div
                  className={`lg:sticky lg:top-24 lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2 lg:col-start-8"
                  }`}
                >
                  <p className="nav-label text-oxblood">{chapter.subtitle}</p>
                  <h2 className="font-display mt-3 text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.04] text-charcoal">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/80 md:text-base">
                    {chapter.description}
                  </p>
                  <div className="mt-8">
                    <MaskImage
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      width={1000}
                      height={750}
                      containerClassName="aspect-[4/3] w-full bg-porcelain"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </div>
                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="nav-label inline-block border-b border-charcoal/40 pb-1 text-charcoal transition-colors hover:border-oxblood hover:text-oxblood"
                    >
                      Enquire About {chapter.title}
                    </Link>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-2 lg:col-span-6 ${
                    isEven
                      ? "lg:order-2 lg:col-start-7"
                      : "lg:order-1 lg:col-start-1"
                  }`}
                >
                  {chapter.categories.map((cat) => (
                    <div
                      key={cat.name}
                      className="border-b border-charcoal/15 pb-6"
                    >
                      <h3 className="font-serif text-2xl text-oxblood">
                        {cat.name}
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm text-charcoal/80">
                        {cat.items.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <SiteFooter variant="compact" />
    </>
  );
}
