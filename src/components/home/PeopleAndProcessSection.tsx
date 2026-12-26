import Link from "next/link";
import { planningProcess } from "@/data/services";
import { MaskImage } from "@/components/motion/MaskImage";

export function PeopleAndProcessSection() {
  return (
    <section
      className="flex flex-col justify-center bg-porcelain py-16 lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="people-process-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Atelier Still Life */}
        <div className="lg:col-span-5">
          <MaskImage
            src="/images/services/planning-atelier-desk.jpg"
            alt="Love April Weddings planning atelier with floral samples and silk swatches"
            width={900}
            height={1200}
            containerClassName="aspect-[4/5] max-h-[66svh] w-full bg-linen"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>

        {/* Right: Team + 4-Stage Planning Journey */}
        <div className="lg:col-span-6 lg:col-start-7">
          <h2
            id="people-process-heading"
            className="font-display text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.06] text-ink"
          >
            Crafted With Personal Attention.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80 md:text-base">
            Led by an intimate core team of two, we focus on one celebration at
            a time—bringing in trusted specialists for larger gatherings so
            every detail receives our undivided care.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2">
            {planningProcess.map((step) => (
              <div key={step.stage}>
                <h3 className="font-serif text-xl text-oxblood">
                  {step.stage}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/75 md:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="nav-label inline-block border-b border-ink/40 pb-1 text-ink transition-colors hover:border-oxblood hover:text-oxblood"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
