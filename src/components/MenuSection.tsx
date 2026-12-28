"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Coffee, Mountain, Sparkles, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/bunn";
import { useReducedMotion } from "@/hooks/useMotionPreferences";

interface MenuSectionProps {
  onOpenReserve: () => void;
}

export function MenuSection({ onOpenReserve }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!listRef.current || reducedMotion) return;
    const rows = listRef.current.querySelectorAll("[data-menu-row]");
    gsap.fromTo(
      rows,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [activeCategory, reducedMotion]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedItem]);

  return (
    <section
      id="menu"
      className="relative bg-[#f2e8d8] text-[#22130c] py-16 md:py-22"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Compact Café Header & Filter Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-7 border-b border-[#22130c]/12">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-light tracking-[-0.015em] text-[#22130c]">
              Café Menu
            </h2>
            <p className="mt-1.5 text-sm text-[#5c493d]">
              Single-origin espresso bar & daily studio pastry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter café menu"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`menu-filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-1.5 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#22130c] font-medium"
                      : "text-[#5c493d]/70 hover:text-[#22130c]"
                  }`}
                >
                  {category}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#b47b49] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 2-Column Café Menu List */}
        <div
          ref={listRef}
          className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2"
        >
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-menu-row
              id={`menu-item-${item.id}`}
              onClick={() => setSelectedItem(item)}
              className="group flex items-center gap-5 text-left py-2 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b47b49] rounded-sm"
            >
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-sm bg-[#e6d9c4]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="96px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-2xl font-normal text-[#22130c] transition-colors group-hover:text-[#8f5b2e] truncate">
                    {item.name}
                  </h3>
                  <span
                    className="hidden sm:block flex-1 border-b border-dotted border-[#22130c]/22 mb-1.5"
                    aria-hidden="true"
                  />
                  <span className="font-display text-xl text-[#1e2b1b] shrink-0">
                    {item.price}
                  </span>
                </div>

                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#8f5b2e] truncate">
                  {item.shortNote}
                </p>

                <p className="mt-1.5 text-[13px] leading-snug text-[#5c493d] line-clamp-1">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tasting Detail Modal */}
      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#120905]/82 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative grid w-full max-w-3xl overflow-hidden rounded-sm bg-[#f2e8d8] text-[#22130c] shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              id="menu-modal-close"
              aria-label="Close tasting details"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#f2e8d8]/92 text-[#22130c] transition-colors hover:bg-[#22130c] hover:text-[#f2e8d8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[#e6d9c4]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="md:col-span-6 flex flex-col justify-between p-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#2f422a]">
                  {selectedItem.category}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3
                    id="menu-modal-title"
                    className="font-display text-3xl font-light text-[#22130c]"
                  >
                    {selectedItem.name}
                  </h3>
                  <span className="font-display text-2xl text-[#8f5b2e]">
                    {selectedItem.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5c493d]">
                  {selectedItem.description}
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-[#22130c]/12 pt-4 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-[#5c493d]">
                      <Mountain className="h-3.5 w-3.5 text-[#2f422a]" />
                      Origin
                    </dt>
                    <dd className="text-[#22130c] text-right">
                      {selectedItem.origin} · {selectedItem.elevation}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-[#5c493d]">
                      <Coffee className="h-3.5 w-3.5 text-[#b47b49]" />
                      Recipe
                    </dt>
                    <dd className="text-[#22130c] text-right">
                      {selectedItem.recipe}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-[#5c493d]">
                      <Sparkles className="h-3.5 w-3.5 text-[#8f5b2e]" />
                      Pairing
                    </dt>
                    <dd className="text-[#22130c] text-right">
                      {selectedItem.pairing}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  onOpenReserve();
                }}
                className="mt-6 w-full rounded-full bg-[#22130c] px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#f2e8d8] transition-colors hover:bg-[#2f422a] cursor-pointer"
              >
                Reserve at the Bar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
