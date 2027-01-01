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

const CATEGORY_PREVIEWS: Record<MenuCategory, string> = {
  All: "cardamom-cortado",
  Espresso: "single-origin-espresso",
  Milk: "velvet-cappuccino",
  "Cold Brew": "slow-drip-cold-brew",
  Desserts: "house-tiramisu",
};
const PREVIEW_ITEMS = Object.entries(CATEGORY_PREVIEWS).map(([category, id]) => ({
  category,
  item: MENU_ITEMS.find(item => item.id === id)!,
}));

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

  const preview = MENU_ITEMS.find(item => item.id === CATEGORY_PREVIEWS[activeCategory])!;

  useEffect(() => {
    if (!listRef.current || reducedMotion) return;
    const rows = listRef.current.querySelectorAll("[data-menu-row]");
    const animation = gsap.fromTo(
      rows,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
    return () => { animation.revert(); };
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
      className="cafe-menu relative bg-[#f2e8d8] text-[#22130c]"
    >
      <div className="cafe-menu-shell">
        <div className="cafe-menu-heading">
          <div><h2 className="font-display">At the coffee bar</h2><p>Espresso, milk, something sweet.</p></div>
          <div className="cafe-menu-filters" role="group" aria-label="Filter coffee bar menu">
            {MENU_CATEGORIES.map(category => <button key={category} type="button" aria-pressed={activeCategory === category} id={`menu-filter-${category.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setActiveCategory(category)}>{category === "All" ? "Full menu" : category}</button>)}
          </div>
        </div>
        <div className="cafe-menu-layout">
          <figure className="cafe-menu-photograph">
            <button type="button" className="cafe-menu-image menu-preview-button" onClick={() => setSelectedItem(preview)} aria-label={`View details for ${preview.name}`}>
              {PREVIEW_ITEMS.map(({ category, item }) => <span key={category} className={`menu-preview-layer${activeCategory === category ? " is-active" : ""}`} aria-hidden={activeCategory !== category}><Image src={item.image} alt={activeCategory === category ? item.imageAlt : ""} fill sizes="(max-width: 767px) 100vw, 38vw" className="object-cover" /></span>)}
              {(activeCategory === "All" || activeCategory === "Milk" || activeCategory === "Espresso") && <span className="cup-steam" aria-hidden="true"><i /><i /><i /></span>}
              <span className="preview-open" aria-hidden="true">&#8599;</span>
            </button>
            <figcaption className="menu-preview-caption" key={activeCategory}>
              <span className="editorial-label">{activeCategory === "All" ? "A BUNN favourite" : activeCategory}</span>
              <span className="menu-preview-title">{preview.name}<span>{preview.price}</span></span>
              <span className="menu-preview-notes">{preview.tastingNotes.join(" / ")}</span>
            </figcaption>
          </figure>
          <div ref={listRef} className="cafe-menu-list">
            {filteredItems.map(item => <button key={item.id} type="button" data-menu-row id={`menu-item-${item.id}`} onClick={() => setSelectedItem(item)} className="cafe-menu-row">
              <span className="cafe-menu-name">{item.name}<span className="cafe-menu-notes">{item.tastingNotes.join(" · ")}</span></span>
              <span className="cafe-menu-price">{item.price}</span>
              <span className="cafe-menu-thumb"><Image src={item.image} alt={item.imageAlt} fill sizes="64px" className="object-cover" /></span>
            </button>)}
          </div>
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
            className="relative grid w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-sm bg-[#f2e8d8] text-[#22130c] shadow-2xl md:grid-cols-12"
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
