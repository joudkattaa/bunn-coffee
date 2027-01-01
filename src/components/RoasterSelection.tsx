import Image from "next/image";
import { ORIGIN_LOTS, BRAND_INFO } from "@/data/bunn";

interface EditorialProps {
  onOpenReserve: () => void;
}

export function RoasterSelection({ onOpenReserve }: EditorialProps) {
  const lot = ORIGIN_LOTS[0];
  return (
    <section className="roaster-selection" aria-labelledby="selection-title">
      <div className="selection-heading"><span className="editorial-label">From our roasting table</span><span className="selection-number">Selection / 01</span></div>
      <div className="selection-grid">
        <figure className="selection-photo"><Image src="/images/hero-bean.jpg" alt="Roasted coffee bean photographed in warm, directional light" fill sizes="(max-width: 767px) 90vw, 44vw" className="object-cover" /><span className="bean-motes" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ left: `${8 + (i * 23) % 84}%`, top: `${15 + (i * 17) % 70}%`, animationDelay: `${-i * 1.3}s`, animationDuration: `${5 + i % 4}s` }} />)}</span><figcaption>Small batches. Individual character.</figcaption></figure>
        <div className="selection-copy">
          <span className="editorial-label">The roaster’s choice / {lot.country}</span>
          <h2 id="selection-title">An origin.<br /><em>A lasting impression.</em></h2>
          <p className="selection-origin">{lot.region}, {lot.country}</p>
          <p className="selection-story">{lot.story}</p>
          <div className="tasting-notes">{lot.notes.map(note => <span key={note}>{note}</span>)}</div>
          <dl className="selection-facts"><div><dt>Producer</dt><dd>{lot.farm}</dd></div><div><dt>Process</dt><dd>{lot.process}</dd></div><div><dt>Elevation</dt><dd>{lot.altitude}</dd></div><div><dt>Roast</dt><dd>{lot.roastLevel}</dd></div></dl>
          <button type="button" className="editorial-link" onClick={onOpenReserve}>Taste it at the bar <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </section>
  );
}

export function VisitSection({ onOpenReserve }: EditorialProps) {
  return (
    <section id="visit" className="visit-section" aria-labelledby="visit-title">
      <div className="visit-photo"><Image src="/images/story-roastery.jpg" alt="Warm timber counters and soft natural light inside the coffee bar" fill sizes="(max-width: 767px) 100vw, 60vw" className="object-cover" /><span className="visit-photo-caption">The space / Moda, Istanbul</span></div>
      <div className="visit-copy"><span className="editorial-label">Stay for a while</span><h2 id="visit-title">Your table.<br /><em>Your little ritual.</em></h2><p>Warm ceramics, the scent of a fresh grind, and time for another cup.</p><address>{BRAND_INFO.address}<br />{BRAND_INFO.city}</address><dl className="visit-hours">{BRAND_INFO.hours.map(entry => <div key={entry.days}><dt>{entry.days}</dt><dd>{entry.time}</dd></div>)}</dl><button type="button" onClick={onOpenReserve} className="visit-reserve">Reserve a table <span aria-hidden="true">↗</span></button></div>
    </section>
  );
}
