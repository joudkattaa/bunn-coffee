"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import {
  useReducedMotion,
  useWebGLSupport,
} from "@/hooks/useMotionPreferences";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

gsap.registerPlugin(ScrollTrigger);

const CinemaEngine = dynamic(
  () => import("./CinemaEngine").then((m) => m.CinemaEngine),
  { ssr: false }
);

interface FilmBeat {
  id: string;
  image: string;
  imageAlt: string;
  headline: string;
  subline?: string;
  align: "center" | "bottom";
  range: [number, number];
}

const FILM_BEATS: FilmBeat[] = [
  {
    id: "branch",
    image: "/images/journey-branch.jpg",
    imageAlt: "Dewy ripe crimson coffee cherries on a sunlit forest branch",
    headline: "BUNN",
    subline: "Born in highland shade. Roasted for stillness.",
    align: "center",
    range: [0.0, 0.14],
  },
  {
    id: "harvest",
    image: "/images/journey-harvest.jpg",
    imageAlt: "Artisan hands picking ripe red coffee cherries",
    headline: "Picked at peak crimson.",
    align: "bottom",
    range: [0.15, 0.28],
  },
  {
    id: "green",
    image: "/images/journey-green.jpg",
    imageAlt: "Raw washed green coffee beans resting in natural linen",
    headline: "Washed in mountain light.",
    align: "bottom",
    range: [0.29, 0.42],
  },
  {
    id: "bean",
    image: "/images/hero-bean.jpg",
    imageAlt: "Macro roasted Arabica coffee bean rotating in caramel rim light",
    headline: "One seed. Endless aroma.",
    align: "bottom",
    range: [0.43, 0.57],
  },
  {
    id: "roast",
    image: "/images/journey-roast.jpg",
    imageAlt: "Small-batch coffee beans roasting with billowing smoke",
    headline: "Fire meets patience.",
    align: "bottom",
    range: [0.58, 0.72],
  },
  {
    id: "grind",
    image: "/images/journey-grind.jpg",
    imageAlt: "Fresh espresso grounds cascading from brass burrs",
    headline: "Ground to velvet precision.",
    align: "bottom",
    range: [0.73, 0.85],
  },
  {
    id: "pour",
    image: "/images/journey-extraction.jpg",
    imageAlt: "Rich molten espresso pouring into swirling golden crema",
    headline: "Molten crema. Pure ritual.",
    subline: "Scroll into the café bar.",
    align: "bottom",
    range: [0.86, 1.0],
  },
];

export function CinemaExperience() {
  const trackRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [contextLost, setContextLost] = useState(false);

  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const useWebGL = webglSupported && !contextLost && !reducedMotion;

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          if (progressLineRef.current) {
            progressLineRef.current.style.transform = `scaleX(${Math.max(0.015, p)})`;
          }

          let next = 0;
          for (let i = 0; i < FILM_BEATS.length; i++) {
            if (p >= FILM_BEATS[i].range[0] - 0.025) {
              next = i;
            }
          }
          setActiveBeat((prev) => (prev === next ? prev : next));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Accessible reduced-motion vertical visual sequence (zero heavy motion)
  if (reducedMotion) {
    return (
      <section id="film" className="relative w-full bg-[#120905]">
        {FILM_BEATS.map((beat, idx) => (
          <div
            key={beat.id}
            className="relative flex h-[78svh] w-full items-end justify-center overflow-hidden"
          >
            <Image
              src={beat.image}
              alt={beat.imageAlt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120905]/80 via-[#120905]/25 to-[#120905]/30" />
            <div className="relative z-10 pb-16 px-6 text-center">
              {idx === 0 ? (
                <h1 className="font-display text-6xl sm:text-7xl tracking-[0.28em] font-light text-[#f2e8d8]">
                  {beat.headline}
                </h1>
              ) : (
                <h2 className="font-display text-4xl sm:text-5xl font-light text-[#f2e8d8]">
                  {beat.headline}
                </h2>
              )}
              {beat.subline ? (
                <p className="mt-3 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#e6d9c4]/85">
                  {beat.subline}
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      id="film"
      ref={trackRef}
      className="relative w-full bg-[#120905]"
      style={{ height: "640vh" }}
    >
      {/* Sticky full-bleed 100vw × 100svh cinema screen */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#120905]">
        {/* Crisp poster always rendered immediately underneath for instant first paint */}
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/journey-branch.jpg"
            alt="Ripe red coffee cherries on a sunlit forest coffee branch"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#120905]/28" />
        </div>

        {/* Continuous WebGL GLSL Film Canvas (or seamless CSS zoom fallback) */}
        <div className="absolute inset-0 z-10">
          {useWebGL ? (
            <WebGLErrorBoundary
              fallback={
                <CssCinemaFallback activeBeat={activeBeat} />
              }
            >
              <CinemaEngine
                progressRef={progressRef}
                onContextLost={() => setContextLost(true)}
              />
            </WebGLErrorBoundary>
          ) : (
            <CssCinemaFallback activeBeat={activeBeat} />
          )}
        </div>

        {/* Minimal Floating Typography Over Full-Screen Cinema */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 sm:px-10">
          <div className="h-20" aria-hidden="true" />

          {/* Beat 0 Opening Brand Reveal (center screen) */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ease-out ${
              activeBeat === 0
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 -translate-y-6 scale-95"
            }`}
          >
            <h1 className="font-display text-[clamp(4rem,13vw,9.5rem)] font-light leading-none tracking-[0.26em] text-[#f2e8d8] pl-[0.26em] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
              BUNN
            </h1>
            <p className="mt-5 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#f2e8d8]/88 drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)]">
              Born in highland shade · Roasted for stillness
            </p>
          </div>

          {/* Beats 1–6 Minimal Lower-Third Story Lines */}
          <div className="relative flex flex-col items-center justify-end pb-14 sm:pb-16 min-h-[140px]">
            {FILM_BEATS.slice(1).map((beat, idx) => {
              const beatNumber = idx + 1;
              const isActive = activeBeat === beatNumber;
              const isFinal = beatNumber === FILM_BEATS.length - 1;

              return (
                <div
                  key={beat.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-x-0 bottom-14 sm:bottom-16 flex flex-col items-center text-center px-4 transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                >
                  <p className="font-display text-[clamp(2rem,5.2vw,3.9rem)] font-light italic leading-[1.06] tracking-[-0.01em] text-[#f2e8d8] drop-shadow-[0_8px_28px_rgba(0,0,0,0.8)]">
                    {beat.headline}
                  </p>
                  {isFinal ? (
                    <a
                      href="#menu"
                      id="cinema-cta-menu"
                      className={`mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#f2e8d8]/92 backdrop-blur-sm px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#1a0f09] transition-all duration-300 hover:bg-[#d6a16e] ${
                        isActive ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                    >
                      Explore the Menu
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              );
            })}

            {/* Subtle scroll cue only on opening frame */}
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: Math.round(window.innerHeight * 0.92),
                  behavior: "smooth",
                });
              }}
              aria-label="Scroll to begin the coffee journey"
              className={`pointer-events-auto flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#f2e8d8]/80 transition-opacity duration-500 ${
                activeBeat === 0 ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <span>Scroll</span>
              <span className="relative h-10 w-px overflow-hidden bg-[#f2e8d8]/25">
                <span className="absolute inset-0 bg-[#d6a16e] animate-scroll-pulse" />
              </span>
            </a>
          </div>
        </div>

        {/* Razor-thin continuous film reel progress bar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#f2e8d8]/10"
          aria-hidden="true"
        >
          <div
            ref={progressLineRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#4e6346] via-[#b47b49] to-[#d6a16e]"
            style={{ transform: "scaleX(0.015)" }}
          />
        </div>
      </div>
    </section>
  );
}

function CssCinemaFallback({ activeBeat }: { activeBeat: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#120905]">
      {FILM_BEATS.map((beat, idx) => (
        <div
          key={beat.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            idx === activeBeat ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
        >
          <Image
            src={beat.image}
            alt={beat.imageAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[#120905]/72 via-transparent to-[#120905]/40" />
    </div>
  );
}
