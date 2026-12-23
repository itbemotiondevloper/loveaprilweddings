import { MaskImage } from "@/components/motion/MaskImage";

export function InterludeSection() {
  return (
    <section
      className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-espresso text-ivory"
      aria-label="Atmospheric wedding reception"
    >
      <MaskImage
        src="/images/editorial/grand-reception-chandeliers.jpg"
        alt="Lavish Indian wedding reception with crystal chandeliers, candlelit dining tables, and deep wine florals"
        fill
        parallax
        containerClassName="absolute inset-0"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-espresso/45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="font-editorial text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.15] text-ivory">
          Some moments are meant <br />
          <span className="italic text-champagne">to stay with us forever.</span>
        </p>
      </div>
    </section>
  );
}
