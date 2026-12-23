import { MaskImage } from "@/components/motion/MaskImage";

export function PhilosophyStatementSection() {
  return (
    <section
      className="flex flex-col justify-center bg-parchment py-16 text-charcoal lg:h-svh lg:py-0 lg:pt-16"
      aria-labelledby="words-heading"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 id="words-heading" className="nav-label text-brass">
            Words That Stay With Us
          </h2>
          <blockquote className="font-display mt-6 text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.08] text-charcoal">
            “We focus on one wedding at a time—so every detail, every quiet
            pause, and every celebration receives our undivided heart.”
          </blockquote>
          <p className="mt-6 text-sm text-charcoal/70">
            — Love April Weddings
          </p>
        </div>

        <div className="lg:col-span-3 lg:col-start-10">
          <MaskImage
            src="/images/gallery/traditional-mandap-ceremony.jpg"
            alt="Authentic Indian wedding ceremony under a decorated mandap"
            fill
            containerClassName="aspect-[4/3] w-full bg-porcelain"
            sizes="(max-width: 1024px) 100vw, 25vw"
          />
        </div>
      </div>
    </section>
  );
}
