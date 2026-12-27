import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Love April Weddings.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-porcelain pt-32 pb-20 text-charcoal md:pt-40 md:pb-28">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-charcoal">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-charcoal/80 md:text-base">
            <p>
              Love April Weddings respects your privacy and is committed to
              protecting any personal details you share when enquiring about
              our wedding planning services.
            </p>
            <p>
              Information submitted through our enquiry form is used solely to
              prepare your WhatsApp consultation message and respond to your
              celebration request. We do not sell, rent, or distribute your
              contact information to third parties.
            </p>
            <p>
              For any privacy-related questions, please contact us at{" "}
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
