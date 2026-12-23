import Image from "next/image";
import Link from "next/link";
import { RevealText } from "@/components/motion/RevealText";

export function FinalCtaSection() {
  return (
    <section
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-espresso text-ivory"
      aria-labelledby="final-cta-heading"
    >
      <Image
        src="/images/editorial/candlelit-aisle-cta.jpg"
        alt="Indian wedding couple walking hand-in-hand through a candlelit floral aisle in a heritage palace courtyard"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/45 to-espresso/20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 md:px-12 lg:px-16">
        <div className="max-w-xl">
          <RevealText>
            <p className="eyebrow text-champagne">Your Celebration Awaits</p>
            <h2
              id="final-cta-heading"
              className="font-editorial mt-5 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] text-ivory"
            >
              Let&apos;s Create Something{" "}
              <span className="italic text-champagne">Beautifully Yours.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/85">
              Tell us a little about your celebration. Together, we can begin
              shaping a wedding that feels like you.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-block border border-champagne bg-champagne px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors duration-300 hover:bg-ivory hover:border-ivory"
              >
                Start Planning Your Wedding
              </Link>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
