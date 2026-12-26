"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Destinations", href: "/destinations" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between rounded-full border border-white/15 bg-oxblood/95 px-5 text-white shadow-lg backdrop-blur-md md:px-7">
          {/* Left: Logo */}
          <Link
            href="/"
            aria-label="Love April Weddings Home"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85"
          >
            <Image
              src="/logo.webp"
              alt="Love April Weddings"
              width={180}
              height={52}
              priority
              className="h-10 w-auto object-contain md:h-11"
            />
          </Link>

          {/* Center: Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-label rounded-full px-5 py-2 transition-colors duration-300 ${
                    active
                      ? "bg-white text-oxblood font-medium"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Contact Pill CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="nav-label hidden rounded-full bg-white px-6 py-2.5 text-oxblood font-medium transition-colors duration-300 hover:bg-white/90 sm:inline-block"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-porcelain/20 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-oxblood px-8 pt-28 pb-10 text-porcelain lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {siteConfig.navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-serif text-3xl tracking-tight transition-colors ${
                      active ? "text-brass" : "text-porcelain hover:text-brass"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-porcelain/15 pt-6 text-xs tracking-[0.12em] text-porcelain/75">
              <p className="mb-2 uppercase text-brass">{siteConfig.tagline}</p>
              <div className="flex flex-col gap-1.5">
                <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
                <a href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
