import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Love April Weddings.",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-porcelain pt-32 pb-20 text-charcoal md:pt-40 md:pb-28">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-charcoal">
            Terms &amp; Conditions
          </h1>
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-charcoal/80 md:text-base">
            <p>
              All wedding planning engagements with Love April Weddings are
              governed by a tailored service agreement outlining scope,
              timelines, and deliverables for your celebration.
            </p>
            <p>
              Planning services start at ₹5 lakh per wedding depending on scope
              and scale. Weather contingency plans for outdoor celebrations are
              activated two to three days prior, depending on the forecast.
            </p>
            <p>
              For booking terms or enquiries, please reach out to{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="border-b border-charcoal/40 text-oxblood"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="border-b border-charcoal/40 text-oxblood"
              >
                {siteConfig.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <SiteFooter variant="compact" />
    </>
  );
}
