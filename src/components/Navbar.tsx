"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { href: "#film", label: "Our coffee" },
  { href: "#menu", label: "Menu" },
  { href: "#origins", label: "Origins" },
  { href: "#contact", label: "Visit" },
];

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#120905]/82 backdrop-blur-md py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-20">
          <a
            href="#film"
            id="nav-logo"
            aria-label="BUNN Home"
            className="font-display text-3xl tracking-[0.16em] font-medium text-[#f2e8d8] transition-opacity hover:opacity-80"
          >
            BUNN
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                id={`nav-${link.label.toLowerCase()}`}
                className="text-[12px] tracking-[0.04em] text-[#f2e8d8]/82 transition-colors hover:text-[#d6a16e]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              id="nav-reserve-btn"
              onClick={onOpenReserve}
              className="hidden sm:inline-flex items-center border-b border-[#f2e8d8]/50 px-1 py-1.5 text-[12px] tracking-[0.04em] text-[#f2e8d8] transition-all hover:bg-[#b47b49] hover:text-[#120905] cursor-pointer"
            >
              Reserve
            </button>

            <button
              type="button"
              id="nav-mobile-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f2e8d8]/12 text-[#f2e8d8]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation */}
      <div
        className={`fixed inset-0 z-40 bg-[#120905]/96 backdrop-blur-xl transition-all duration-400 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        inert={!mobileOpen}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8 px-8 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-4xl font-light text-[#f2e8d8] hover:text-[#d6a16e] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            id="mobile-reserve-btn"
            onClick={() => {
              setMobileOpen(false);
              onOpenReserve();
            }}
            className="mt-4 rounded-full bg-[#b47b49] px-8 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[#120905]"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </>
  );
}
