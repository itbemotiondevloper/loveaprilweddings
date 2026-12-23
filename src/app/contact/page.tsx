import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Begin a conversation with Love April Weddings. Share your celebration details or reach us directly by phone, email, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <section className="flex flex-col justify-center bg-porcelain pt-24 pb-14 lg:min-h-svh lg:pt-16 lg:pb-0">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-ink">
              Shall We Begin?
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
              We recommend reaching out three to six months ahead of your
              celebration. Share a few details, or connect with us directly.
            </p>

            <div className="mt-10 space-y-5 border-t border-ink/15 pt-6 text-sm">
              <div>
                <p className="nav-label text-[10px] text-ink/55">Telephone</p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-1 inline-block text-base text-ink transition-colors hover:text-oxblood"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>

              <div>
                <p className="nav-label text-[10px] text-ink/55">Email</p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-1 inline-block text-base text-ink transition-colors hover:text-oxblood"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div>
                <p className="nav-label text-[10px] text-ink/55">WhatsApp</p>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block border-b border-ink/40 pb-0.5 text-base text-ink transition-colors hover:border-oxblood hover:text-oxblood"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-b border-ink/20 py-8 md:py-10">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <FaqSection background="linen" />
      <SiteFooter variant="compact" />
    </>
  );
}
