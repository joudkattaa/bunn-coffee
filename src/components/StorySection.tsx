"use client";

import Image from "next/image";
import { useState } from "react";
import { ORIGIN_LOTS } from "@/data/bunn";

interface StorySectionProps {
  onOpenReserve: () => void;
}

export function StorySection({ onOpenReserve }: StorySectionProps) {
  const [selectedLotId, setSelectedLotId] = useState(ORIGIN_LOTS[0].id);
  const activeLot =
    ORIGIN_LOTS.find((l) => l.id === selectedLotId) ?? ORIGIN_LOTS[0];

  const sensoryEntries = [
    { label: "Acidity", value: activeLot.sensory.acidity },
    { label: "Sweetness", value: activeLot.sensory.sweetness },
    { label: "Body", value: activeLot.sensory.body },
    { label: "Aroma", value: activeLot.sensory.aroma },
  ];

  return (
    <section
      id="origins"
      className="relative overflow-hidden bg-[#1e2b1b] text-[#f2e8d8]"
    >
      {/* Full-bleed atmospheric background photograph blended smoothly */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/story-terroir.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-24"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e2b1b]/90 via-[#1e2b1b]/76 to-[#120905]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-18 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Clean origin selector & sensory narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-6">
              {ORIGIN_LOTS.map((lot) => {
                const isSelected = lot.id === selectedLotId;
                return (
                  <button
                    key={lot.id}
                    type="button"
                    id={`origin-tab-${lot.id}`}
                    onClick={() => setSelectedLotId(lot.id)}
                    className={`relative pb-1.5 text-[11px] uppercase tracking-[0.24em] transition-colors cursor-pointer ${
                      isSelected
                        ? "text-[#d6a16e] font-medium"
                        : "text-[#f2e8d8]/55 hover:text-[#f2e8d8]"
                    }`}
                  >
                    {lot.country}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#d6a16e] transition-transform duration-300 origin-left ${
                        isSelected ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#f2e8d8]">
                {activeLot.region},{" "}
                <em className="italic text-[#d6a16e]">{activeLot.country}</em>
              </h2>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#c9baa5]/85">
                {activeLot.farm} · {activeLot.altitude} · {activeLot.process}
              </p>
            </div>

            <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#e6d9c4]/90">
              {activeLot.story}
            </p>

            {/* Minimal inline sensory bars */}
            <div className="grid max-w-md grid-cols-2 gap-x-8 gap-y-4 pt-2">
              {sensoryEntries.map((entry) => (
                <div key={entry.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                    <span className="text-[#e6d9c4]/80">{entry.label}</span>
                    <span className="text-[#d6a16e]">{entry.value}</span>
                  </div>
                  <div className="h-[2px] w-full bg-[#f2e8d8]/15">
                    <div
                      className="h-full bg-[#d6a16e] transition-all duration-700 ease-out"
                      style={{ width: `${entry.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenReserve}
                className="text-[11px] uppercase tracking-[0.24em] text-[#f2e8d8] border-b border-[#b47b49] pb-1 hover:text-[#d6a16e] transition-colors cursor-pointer"
              >
                Book a Friday Cupping Flight
              </button>
            </div>
          </div>

          {/* Right: Atmospheric roastery photograph */}
          <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-sm shadow-2xl shadow-black/45">
            <Image
              src="/images/story-roastery.jpg"
              alt="BUNN minimalist timber and plaster specialty coffee bar"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120905]/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
