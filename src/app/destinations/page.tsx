import type { Metadata } from "next";
import Link from "next/link";
import { destinationInspirations } from "@/data/destinations";
import { MaskImage } from "@/components/motion/MaskImage";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Destination Weddings",
  description:
    "Destination wedding inspiration across heritage palaces, beachside resorts, garden estates, and mountain retreats.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="flex flex-col justify-center bg-oxblood pt-24 pb-12 text-porcelain lg:h-svh lg:pt-16 lg:pb-0">
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-porcelain">
              Where Love Takes You.
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-porcelain/80">
              Destination weddings are supported across India and beyond,
              shaped around each landscape, architecture, and light.
            </p>
          </div>

          <MaskImage
            src="/images/destinations/beach-sunset-ceremony.jpg"
            alt="Beachside destination wedding ceremony at sunset with ivory draped fabrics"
            width={1600}
            height={900}
            priority
            containerClassName="aspect-[16/9] max-h-[60svh] w-full bg-ink/30"
            sizes="100vw"
          />
        </div>
      </section>

      <section className="bg-porcelain py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {destinationInspirations.map((dest) => (
              <article key={dest.id} className="space-y-4">
                <MaskImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  containerClassName="aspect-[4/3] w-full bg-linen"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div>
                  <p className="nav-label text-oxblood">{dest.atmosphere}</p>
                  <h2 className="font-serif mt-1.5 text-2xl text-ink">
                    {dest.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {dest.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-ink/15 pt-10 text-center">
            <p className="text-sm text-ink/75">
              Weather contingency plans are activated two to three days prior,
              depending on the forecast.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="nav-label inline-block border border-ink px-8 py-3.5 text-ink transition-colors hover:bg-oxblood hover:border-oxblood hover:text-porcelain"
              >
                Discuss Your Destination
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter variant="compact" />
    </>
  );
}
