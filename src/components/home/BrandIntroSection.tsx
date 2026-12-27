import Link from "next/link";
import { MaskImage } from "@/components/motion/MaskImage";
import { RevealText } from "@/components/motion/RevealText";

export function BrandIntroSection() {
  return (
    <section
      className="flex flex-col justify-center bg-porcelain py-16 lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12">
        {/* Left: Asymmetric Vertical Frame + Smaller Detail */}
        <div className="relative lg:col-span-5">
          <MaskImage
            src="/images/editorial/bridal-lehenga-arch.jpg"
            alt="Indian bride in an intricately embroidered ivory lehenga beside a heritage arch"
            width={900}
            height={1200}
            parallax
            containerClassName="aspect-[3/4] max-h-[68svh] w-full bg-parchment"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />

          <div className="mt-6 w-40 md:absolute md:-right-12 md:-bottom-8 md:mt-0 md:w-44">
            <MaskImage
              src="/images/details/bridal-embroidery-macro.jpg"
              alt="Macro detail of embroidered ivory bridal fabric and heirloom jewellery"
              width={400}
              height={500}
              containerClassName="aspect-[4/5] w-full border-4 border-porcelain bg-parchment"
              sizes="180px"
            />
          </div>
        </div>

        {/* Right: Oversized Editorial Statement + Concise Copy */}
        <div className="lg:col-span-5 lg:col-start-8">
          <RevealText>
            <h2
              id="philosophy-heading"
              className="font-display text-[clamp(3rem,5.5vw,5.25rem)] leading-[0.98] text-charcoal"
            >
              The Art of <br />
              Celebrating Love.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/80">
              At Love April Weddings, we believe the most extraordinary
              celebrations are the ones that feel unmistakably yours—shaped
              with unhurried attention, one wedding at a time.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="nav-label inline-block border-b border-charcoal/40 pb-1 text-charcoal transition-colors hover:border-oxblood hover:text-oxblood"
              >
                Discover Our Story
              </Link>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
