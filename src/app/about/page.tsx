import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { MaskImage } from "@/components/motion/MaskImage";
import { DestinationsPreviewSection } from "@/components/home/DestinationsPreviewSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the philosophy and personal approach behind Love April Weddings, led by Panjury V Shankar.",
};

export default function AboutPage() {
  return (
    <>
      <section className="flex flex-col justify-center bg-porcelain pt-24 pb-14 lg:h-svh lg:pt-16 lg:pb-0">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-ink">
              A Season of Beautiful Beginnings.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
              Love April Weddings is a bespoke wedding planning house dedicated
              to crafting celebrations that feel deeply personal, culturally
              rich, and effortlessly composed.
            </p>
            <div className="mt-8 border-t border-ink/15 pt-6">
              <p className="font-serif text-2xl text-oxblood">
                {siteConfig.founder.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {siteConfig.founder.teamNote}
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/contact"
                className="nav-label inline-block border border-ink px-7 py-3 text-ink transition-colors hover:bg-oxblood hover:border-oxblood hover:text-porcelain"
              >
                Begin a Conversation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <MaskImage
              src="/images/editorial/couple-courtyard-moment.jpg"
              alt="Indian bride and groom sharing a quiet moment in a sunlit heritage courtyard"
              width={1200}
              height={1500}
              priority
              containerClassName="aspect-[4/5] max-h-[74svh] w-full bg-linen"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-linen py-20 md:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.06] text-ink">
              One Wedding at a Time.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7">
            <p>
              We believe extraordinary celebrations are born from unhurried
              attention. Rather than managing a high volume of concurrent
              events, we focus on one wedding at a time and limit our monthly
              workload according to the scale of each celebration.
            </p>
            <p>
              From initial concept conversations three to six months ahead of
              your celebration to calm, circumstance-ready on-site direction,
              our core team stays personally invested in every moment.
            </p>
          </div>
        </div>
      </section>

      <DestinationsPreviewSection />

      <SiteFooter variant="compact" />
    </>
  );
}
