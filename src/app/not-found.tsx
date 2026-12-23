import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-ivory px-6 pt-28 pb-20 text-center">
      <div className="max-w-lg">
        <p className="eyebrow text-gold">Page Not Found</p>
        <h1 className="font-editorial mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-[1.08] text-espresso">
          A Quiet <span className="italic text-merlot">Detour.</span>
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-espresso/75 md:text-base">
          The page you are looking for has moved or does not exist. Let us
          guide you back to our world.
        </p>
        <div className="mt-9">
          <Link
            href="/"
            className="inline-block border border-espresso px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors hover:bg-espresso hover:text-ivory"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
