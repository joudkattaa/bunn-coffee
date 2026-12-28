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

            <dl className="origin-facts">
              <div><dt>Process</dt><dd>{activeLot.process}</dd></div>
              <div><dt>Variety</dt><dd>{activeLot.varietal}</dd></div>
              <div><dt>Roast</dt><dd>{activeLot.roastLevel}</dd></div>
              <div><dt>In the cup</dt><dd>{activeLot.notes.join(", ")}</dd></div>
            </dl>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenReserve}
                className="text-[11px] uppercase tracking-[0.24em] text-[#f2e8d8] border-b border-[#b47b49] pb-1 hover:text-[#d6a16e] transition-colors cursor-pointer"
              >
                Join a Friday tasting
              </button>
            </div>
          </div>

          {/* Right: Atmospheric roastery photograph */}
          <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden">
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
