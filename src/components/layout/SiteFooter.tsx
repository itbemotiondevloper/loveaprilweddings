import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface SiteFooterProps {
  variant?: "full" | "compact";
}

export function SiteFooter({ variant = "compact" }: SiteFooterProps) {
  return (
    <footer
      className={`bg-oxblood text-porcelain ${
        variant === "full"
          ? "flex min-h-svh flex-col justify-between pt-20 pb-8"
          : "pt-16 pb-10"
      }`}
    >
      {variant === "full" && (
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 py-8 md:px-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.02] text-porcelain">
              Every extraordinary celebration begins with a conversation.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-porcelain/80">
              Tell us a little about your celebration. Together, we can begin
              shaping a wedding that feels unmistakably yours.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="nav-label inline-block border border-gold bg-gold px-8 py-3.5 text-ink transition-colors duration-300 hover:border-porcelain hover:bg-porcelain"
              >
                Begin Your Story
              </Link>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/editorial/candlelit-aisle-cta.jpg"
                alt="Couple walking through a candlelit floral aisle"
                fill
                sizes="42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-porcelain/15 pt-8 text-xs text-porcelain/75 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span className="font-serif text-base tracking-[0.12em] text-porcelain uppercase">
              Love April Weddings
            </span>
            <a
              href={siteConfig.contact.phoneHref}
              className="transition-colors hover:text-gold"
            >
              {siteConfig.contact.phone}
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="transition-colors hover:text-gold"
            >
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold"
            >
              WhatsApp
            </a>
          </div>

          <p className="text-porcelain/55">
            © 2026 Love April Weddings. Concept imagery shown pending authentic portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
