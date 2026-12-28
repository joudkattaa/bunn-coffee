"use client";

import { useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import { BRAND_INFO } from "@/data/bunn";

interface FooterProps {
  onOpenReserve: () => void;
}

export function Footer({ onOpenReserve }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="bg-[#120905] text-[#f2e8d8] py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12 pb-12 border-b border-[#f2e8d8]/10">
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-3xl tracking-[0.26em] font-light">
              BUNN
            </p>
            <p className="text-sm text-[#c9baa5] leading-relaxed">
              {BRAND_INFO.address}
              <br />
              {BRAND_INFO.city}
            </p>
            <p className="text-xs text-[#c9baa5]/80">
              {BRAND_INFO.email} · {BRAND_INFO.phone}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#c9baa5]">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#d6a16e]">
              Hours
            </p>
            {BRAND_INFO.hours.map((entry) => (
              <div
                key={entry.days}
                className="flex justify-between max-w-xs"
              >
                <span>{entry.days}</span>
                <span className="text-[#f2e8d8]">{entry.time}</span>
              </div>
            ))}
            <button
              type="button"
              id="footer-reserve-btn"
              onClick={onOpenReserve}
              className="mt-2 inline-block text-[11px] uppercase tracking-[0.22em] text-[#d6a16e] border-b border-[#b47b49]/60 pb-0.5 hover:text-[#f2e8d8] transition-colors cursor-pointer"
            >
              Reserve a table
            </button>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#d6a16e]">
              From the roastery
            </p>
            {subscribed ? (
              <p className="flex items-center gap-2 text-xs text-[#f2e8d8]">
                <Check className="h-4 w-4 text-[#d6a16e]" />
                Subscribed (demo confirmation).
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2" noValidate>
                <div className="flex items-center border-b border-[#f2e8d8]/25 focus-within:border-[#d6a16e] pb-1.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-transparent text-sm text-[#f2e8d8] placeholder:text-[#c9baa5]/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    className="pl-3 text-[11px] uppercase tracking-[0.22em] text-[#d6a16e] hover:text-[#f2e8d8] cursor-pointer"
                  >
                    Join
                  </button>
                </div>
                {error ? (
                  <p className="text-xs text-[#e09d6e]" role="alert">
                    {error}
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.14em] text-[#c9baa5]/55">
          <p>© 2026 BUNN · {BRAND_INFO.note}</p>
          <a
            href="#film"
            id="back-to-top-btn"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.22em] text-[#c9baa5] hover:text-[#d6a16e] transition-colors"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
