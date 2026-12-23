"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

const leftLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
];

const rightLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Destinations", href: "/destinations" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const useLightText = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-all duration-500 ${
          useLightText
            ? "bg-transparent text-porcelain"
            : "border-b border-ink/10 bg-porcelain/95 text-ink backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-3 items-center px-6 md:px-12">
          {/* Left Navigation */}
          <nav
            aria-label="Primary navigation left"
            className="hidden items-center gap-8 lg:flex"
          >
            {leftLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-label relative py-1 transition-opacity ${
                    active ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 h-px w-full bg-current" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Centered Brand Mark */}
          <div className="flex justify-center">
            <Link
              href="/"
              className="text-center font-serif text-lg tracking-[0.14em] uppercase transition-opacity hover:opacity-80 md:text-xl"
            >
              Love April
            </Link>
          </div>

          {/* Right Navigation + Enquire */}
          <div className="flex items-center justify-end gap-8">
            <nav
              aria-label="Primary navigation right"
              className="hidden items-center gap-8 lg:flex"
            >
              {rightLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-label relative py-1 transition-opacity ${
                      active ? "opacity-100" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 h-px w-full bg-current" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              className={`nav-label border px-4 py-1.5 transition-colors duration-300 ${
                useLightText
                  ? "border-porcelain/50 text-porcelain hover:bg-porcelain hover:text-ink"
                  : "border-ink/30 text-ink hover:bg-oxblood hover:border-oxblood hover:text-porcelain"
              }`}
            >
              Enquire
            </Link>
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
            className="fixed inset-0 z-40 flex flex-col justify-between bg-oxblood px-8 pt-24 pb-10 text-porcelain lg:hidden"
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
                      active ? "text-gold" : "text-porcelain hover:text-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-porcelain/15 pt-6 text-xs tracking-[0.12em] text-porcelain/75">
              <p className="mb-2 uppercase text-gold">{siteConfig.tagline}</p>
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
