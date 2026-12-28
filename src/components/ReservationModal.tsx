"use client";

import { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Clock, Users, X } from "lucide-react";

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

const TIME_SLOTS = ["09:30", "11:00", "14:00", "16:00", "17:30"];

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("2027-01-08");
  const [time, setTime] = useState("16:00");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setError("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a0f0a]/82 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-sm border border-[#f4ebdd]/14 bg-[#24150f] text-[#f4ebdd] p-7 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          id="reserve-modal-close"
          aria-label="Close reservation dialog"
          onClick={resetAndClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4ebdd]/18 text-[#c9b9a4] hover:border-[#b47b49] hover:text-[#f4ebdd] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmed ? (
          <div className="py-6 text-center space-y-5">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#414c35]/40 text-[#cf9c6d]">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <p className="eyebrow text-[#cf9c6d]">Demo Reservation Saved</p>
            <h3
              id="reserve-modal-title"
              className="font-display text-4xl font-light"
            >
              We&rsquo;ll warm the cups, {name}.
            </h3>
            <p className="text-sm leading-relaxed text-[#c9b9a4] max-w-sm mx-auto">
              A fictional table for <strong className="text-[#f4ebdd]">{guests}</strong>{" "}
              is noted for <strong className="text-[#f4ebdd]">{date}</strong> at{" "}
              <strong className="text-[#f4ebdd]">{time}</strong>. No real booking or
              email was sent—this is a portfolio demonstration.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f4ebdd] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#1a0f0a] hover:bg-[#cf9c6d] transition-colors cursor-pointer"
            >
              Return to BUNN
            </button>
          </div>
        ) : (
          <div>
            <p className="eyebrow text-[#cf9c6d] mb-2">Cupping Bar</p>
            <h3
              id="reserve-modal-title"
              className="font-display text-4xl font-light"
            >
              Reserve a Tasting
            </h3>
            <p className="mt-2 text-sm text-[#c9b9a4]">
              A guided 45-minute flight across our three seasonal origins.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reserve-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#c9b9a4] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="reserve-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Layla Haddad"
                    className="w-full rounded-sm border border-[#f4ebdd]/16 bg-[#1a0f0a]/70 px-3.5 py-2.5 text-sm text-[#f4ebdd] placeholder:text-[#c9b9a4]/35 focus:border-[#b47b49] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reserve-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#c9b9a4] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="reserve-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-sm border border-[#f4ebdd]/16 bg-[#1a0f0a]/70 px-3.5 py-2.5 text-sm text-[#f4ebdd] placeholder:text-[#c9b9a4]/35 focus:border-[#b47b49] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reserve-date"
                    className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#c9b9a4] mb-1.5"
                  >
                    <Calendar className="h-3 w-3 text-[#b47b49]" />
                    Date
                  </label>
                  <input
                    id="reserve-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-sm border border-[#f4ebdd]/16 bg-[#1a0f0a]/70 px-3.5 py-2.5 text-sm text-[#f4ebdd] focus:border-[#b47b49] focus:outline-none [color-scheme:dark]"
                  />
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#c9b9a4] mb-1.5">
                    <Users className="h-3 w-3 text-[#b47b49]" />
                    Guests
                  </span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`flex-1 rounded-sm border py-2.5 text-xs transition-colors cursor-pointer ${
                          guests === count
                            ? "border-[#b47b49] bg-[#b47b49] text-[#1a0f0a] font-medium"
                            : "border-[#f4ebdd]/16 text-[#dfd5c7] hover:border-[#b47b49]/60"
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#c9b9a4] mb-2">
                  <Clock className="h-3 w-3 text-[#b47b49]" />
                  Seating Time
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-full px-4 py-1.5 text-xs transition-colors cursor-pointer ${
                        time === slot
                          ? "bg-[#f4ebdd] text-[#1a0f0a] font-medium"
                          : "border border-[#f4ebdd]/16 text-[#c9b9a4] hover:border-[#b47b49] hover:text-[#f4ebdd]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {error ? (
                <p className="text-xs text-[#e3a378]" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                id="reserve-submit-btn"
                className="w-full rounded-full bg-[#b47b49] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#1a0f0a] transition-colors hover:bg-[#cf9c6d] cursor-pointer"
              >
                Confirm Tasting Request
              </button>

              <p className="text-center text-[11px] text-[#c9b9a4]/55">
                Fictional demo form — no data leaves your browser.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
