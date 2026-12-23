import Link from "next/link";
import { siteConfig } from "@/data/site";
import { MaskImage } from "@/components/motion/MaskImage";
import { RevealText } from "@/components/motion/RevealText";

export function TeamSection() {
  return (
    <section
      className="bg-ivory py-24 md:py-36"
      aria-labelledby="team-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <MaskImage
              src="/images/services/planning-atelier-desk.jpg"
              alt="Love April Weddings planning atelier with floral samples, silk swatches, and stationery"
              width={900}
              height={1200}
              containerClassName="aspect-[3/4] w-full bg-linen"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <p className="mt-3 text-xs tracking-[0.06em] text-espresso/55">
              Atelier still life — authentic team photography forthcoming.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <RevealText>
              <p className="eyebrow text-gold">Personal Attention</p>
              <h2
                id="team-heading"
                className="font-editorial mt-4 text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] text-espresso"
              >
                The People Behind <br />
                <span className="italic">Your Beautiful Beginning.</span>
              </h2>

              <p className="font-serif mt-8 text-2xl text-merlot">
                {siteConfig.founder.name}
              </p>

              <p className="mt-4 text-base leading-relaxed text-espresso/80">
                {siteConfig.founder.teamNote}
              </p>

              <p className="mt-5 text-base leading-relaxed text-espresso/80">
                By focusing on one wedding at a time and limiting our monthly
                workload according to the scale of each celebration, we ensure
                every couple experiences unhurried, deeply personal guidance.
              </p>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="inline-block border-b border-espresso/40 pb-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors hover:border-merlot hover:text-merlot"
                >
                  About Love April Weddings
                </Link>
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
}
