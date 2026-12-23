import { planningProcess } from "@/data/services";
import { RevealText } from "@/components/motion/RevealText";

export function ProcessSection() {
  return (
    <section
      className="bg-linen py-24 md:py-32"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <RevealText className="mb-16 max-w-2xl">
          <p className="eyebrow text-gold">The Journey</p>
          <h2
            id="process-heading"
            className="font-editorial mt-4 text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.06] text-espresso"
          >
            From the First Yes <br />
            <span className="italic">to the Final Farewell.</span>
          </h2>
        </RevealText>

        <div className="grid grid-cols-1 border-t border-espresso/15 md:grid-cols-2 lg:grid-cols-4">
          {planningProcess.map((step, index) => (
            <RevealText
              key={step.stage}
              delay={index * 0.08}
              className="border-b border-espresso/15 py-8 md:border-r md:px-8 md:py-10 md:last:border-r-0 lg:border-b-0 first:md:pl-0"
            >
              <span className="font-serif block text-4xl font-light text-merlot/30">
                0{index + 1}
              </span>
              <h3 className="font-editorial mt-4 text-3xl text-espresso">
                {step.stage}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-espresso/80">
                {step.description}
              </p>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
