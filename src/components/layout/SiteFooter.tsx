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
          ? "flex min-h-svh flex-col justify-between pt-24 pb-10"
          : "pt-20 pb-12"
      }`}
    >
      {variant === "full" && (
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-6 py-10 md:px-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.02] text-porcelain">
              Every extraordinary celebration begins with a conversation.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-porcelain/80">
              Tell us a little about your celebration. Together, we can begin
              shaping a wedding that feels unmistakably yours.
            </p>
            <div className="mt-9">
              <Link
                href="/contact"
                className="nav-label inline-block border border-brass bg-brass px-9 py-4 text-charcoal transition-colors duration-300 hover:border-porcelain hover:bg-porcelain"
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
        <div className="grid grid-cols-1 gap-12 border-t border-porcelain/15 pt-14 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Love April Weddings Home"
              className="inline-block"
            >
              <Image
                src="/logo.webp"
                alt="Love April Weddings"
                width={180}
                height={54}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-porcelain/75">
              Bespoke wedding planning and management for couples seeking
              exclusivity, emotional storytelling, and timeless celebrations.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="nav-label mb-5 text-brass">Navigation</p>
            <ul className="space-y-3 text-sm text-porcelain/80">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-brass"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="nav-label mb-5 text-brass">Begin a Conversation</p>
            <ul className="space-y-3 text-sm text-porcelain/80">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-brass"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-brass"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-3">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-label inline-block border border-porcelain/40 px-6 py-2.5 text-porcelain transition-colors hover:border-brass hover:bg-brass hover:text-charcoal"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-porcelain/10 pt-7 text-xs text-porcelain/55 md:flex-row md:items-center">
          <p>© 2026 Love April Weddings. All rights reserved.</p>
          <p>Concept imagery shown pending authentic portfolio.</p>
        </div>
      </div>
    </footer>
  );
}
