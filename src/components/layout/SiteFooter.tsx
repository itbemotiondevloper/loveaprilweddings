import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface SiteFooterProps {
  variant?: "full" | "compact";
}

export function SiteFooter({ variant: _variant = "compact" }: SiteFooterProps) {
  return (
    <footer className="bg-oxblood text-porcelain pt-2 pb-10">
      {/* {variant === "full" && (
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
      )} */}

      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 border-t border-porcelain/15 pt-10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Love April Weddings Home"
              className="inline-block"
            >
              <Image
                src="/logo.webp"
                alt="Love April Weddings"
                width={260}
                height={78}
                className="h-16 w-auto object-contain md:h-20"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-porcelain/75">
              Bespoke wedding planning and management for couples seeking
              exclusivity, emotional storytelling, and timeless celebrations.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="nav-label mb-5 text-white">Navigation</p>
            <ul className="space-y-3 text-sm text-white/75">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="nav-label mb-5 text-white">Begin a Conversation</p>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-3">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-label inline-block border border-white/40 px-6 py-2.5 text-white transition-colors hover:border-white hover:bg-white hover:text-oxblood"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-porcelain/10 pt-7 text-xs text-porcelain/55 md:flex-row md:items-center">
          <p>© 2026 Love April Weddings. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-porcelain">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-porcelain">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
