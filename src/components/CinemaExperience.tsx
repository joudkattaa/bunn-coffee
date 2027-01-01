"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReducedMotion, useWebGLSupport } from "@/hooks/useMotionPreferences";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";
gsap.registerPlugin(ScrollTrigger);
const CinemaEngine = dynamic(() => import("./CinemaEngine").then(m => m.CinemaEngine), { ssr: false });
const BEATS = [
  { name: "Origin", image: "journey-branch", title: "Coffee, from the source.", note: "Specialty coffee & roastery, Istanbul.", detail: "2,050 m above the ordinary", alt: "Dew-covered crimson coffee cherries in a sunlit forest" },
  { name: "Harvest", image: "journey-harvest", title: "Picked by hand.", note: "Only ripe cherries make the harvest.", detail: "Crimson is our cue", alt: "Hands selecting ripe coffee cherries" },
  { name: "Rest", image: "journey-green", title: "Washed. Dried. Rested.", note: "Care at every stage, before the roast.", detail: "Water. Air. Patience.", alt: "Raw green coffee beans on natural linen" },
  { name: "Character", image: "hero-bean", title: "A single origin.", note: "Each harvest has its own character.", detail: "The promise of a single origin", alt: "Macro photograph of a roasted coffee bean" },
  { name: "Roast", image: "journey-roast", title: "Roasted in small batches.", note: "Time and temperature, carefully judged.", detail: "Warmth becomes aroma", alt: "Coffee beans roasting in a drum roaster" },
  { name: "Grind", image: "journey-grind", title: "Ground to order.", note: "Freshly ground for every cup.", detail: "Precision you can taste", alt: "Fresh coffee grounds cascading from a grinder" },
  { name: "Ritual", image: "journey-extraction", title: "Espresso at BUNN.", note: "Served in warm ceramic. Made to order.", detail: "19 g / 28 seconds / pure pleasure", alt: "Handcrafted ceramic espresso cup and saucer with golden caramel crema" },
];
export function CinemaExperience() {
  const trackRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const lineRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [contextLost, setContextLost] = useState(false);
  const reduced = useReducedMotion();
  const supported = useWebGLSupport();
  useEffect(() => {
    if (!trackRef.current || reduced) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: trackRef.current, start: "top top", end: "bottom bottom", onUpdate: self => {
        progressRef.current = self.progress;
        setActive(Math.min(6, Math.floor(self.progress * 7)));
        if (lineRef.current) lineRef.current.style.transform = `scaleX(${self.progress})`;
      }});
    }, trackRef);
    return () => ctx.revert();
  }, [reduced]);
  const seek = (index: number) => {
    const track = trackRef.current;
    if (track) window.scrollTo({ top: track.offsetTop + (track.offsetHeight - window.innerHeight) * (index / 7), behavior: "smooth" });
  };
  if (reduced) return <section id="film" className="quiet-film">{BEATS.map((beat, i) => <article key={beat.name} className="quiet-scene"><picture>{i === 6 && <source media="(max-width: 767px)" srcSet="/images/journey-extraction-mobile.jpg" />}<Image src={`/images/${beat.image}.jpg`} alt={beat.alt} fill sizes="100vw" preload={i === 0} className="object-cover" /></picture><div className="quiet-caption">{i === 0 ? <h1>{beat.title}</h1> : <h2>{beat.title}</h2>}<p>{beat.note}</p></div></article>)}</section>;
  return <section id="film" ref={trackRef} className="cinema-track" aria-label="From cherry to cup: a seven chapter coffee journey">
    <div className={`cinema-screen${active === 6 ? " cinema-finale" : ""}`}>
      <div className="absolute inset-0"><Image src="/images/journey-branch.jpg" alt={BEATS[0].alt} fill preload sizes="100vw" className="object-cover" /></div>
      <div className="absolute inset-0">{supported && !contextLost ? <WebGLErrorBoundary fallback={<CinemaFallback progressRef={progressRef} />}><CinemaEngine progressRef={progressRef} onContextLost={() => setContextLost(true)} /></WebGLErrorBoundary> : <CinemaFallback progressRef={progressRef} />}</div>
      <div className="cinema-shade" />
      <div className="film-caption" key={active}><span className="film-eyebrow">{active === 0 ? "BUNN / Specialty coffee & roastery" : `${String(active + 1).padStart(2, "0")} / ${BEATS[active].name}`}</span>{active === 0 ? <h1>Good coffee.<br /><em>From the source.</em></h1> : <h2>{BEATS[active].title}</h2>}<p>{BEATS[active].note}</p>{active === 6 ? <a href="#menu" className="film-menu-link">Our menu <ArrowUpRight size={16} /></a> : null}</div>
      <div className="film-bottom"><button className="film-scroll" onClick={() => active === 6 ? document.getElementById("menu")?.scrollIntoView({behavior:"smooth"}) : seek(active + 1)} aria-label="Continue the coffee journey"><ArrowDown size={15} /><span>Follow the coffee</span></button><a href="#menu" className="film-skip">The coffee bar <ArrowUpRight size={14} /></a></div>
      <nav className="film-chapters" aria-label="Coffee journey chapters">{BEATS.map((beat, i) => <button key={beat.name} onClick={() => seek(i)} aria-label={`Chapter ${i + 1}: ${beat.name}`} aria-current={active === i ? "step" : undefined}><span className="chapter-label">{beat.name}</span><span className="chapter-mark" /></button>)}</nav>
      <div className="film-progress" aria-hidden="true"><div ref={lineRef} /></div>
    </div>
  </section>;
}
function CinemaFallback({ progressRef }: { progressRef: React.RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0, smooth = progressRef.current;
    const render = () => {
      smooth += (progressRef.current - smooth) * 0.09;
      const segment = Math.min(smooth * 7, 6.999), index = Math.floor(segment), t = segment - index;
      host.current?.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene, i) => {
        const blend = Math.max(0, Math.min(1, (t - 0.58) / 0.42));
        scene.style.opacity = String(i === index ? 1 : i === index + 1 ? blend * blend * (3 - 2 * blend) : 0);
        scene.style.transform = `scale(${1.04 + (i === index ? t : 0) * 0.18}) translate3d(${i === index ? t * -1.2 : 0}%,0,0)`;
      });
      frame = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(frame);
  }, [progressRef]);
  return <div ref={host} className="absolute inset-0 overflow-hidden">{BEATS.map((beat, i) => <div key={beat.name} data-scene className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}><picture>{i === 6 && <source media="(max-width: 767px)" srcSet="/images/journey-extraction-mobile.jpg" />}<Image src={`/images/${beat.image}.jpg`} alt={beat.alt} fill sizes="100vw" className="object-cover" /></picture></div>)}</div>;
}
