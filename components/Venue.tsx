import { Fragment } from 'react';
import { mapsHref, wedding } from '@/content/wedding';

/** Scene 5 — venue illustration, name, address and map link. */
export function Venue() {
  const { name, addressLines } = wedding.venue;
  return (
    <section className="venue" id="venue" aria-labelledby="venueTitle">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="venue__art"
        src="/assets/mansion.png"
        alt="Decorative illustration of an ornate Baroque building (artwork, not a photograph of the venue)"
        width={1000}
        height={808}
        loading="lazy"
        data-venue-art=""
      />
      <h2 className="script-h" id="venueTitle" data-reveal="">Wedding Venue</h2>
      <p className="venue__name" data-reveal="">{name}</p>
      <address className="venue__addr" data-reveal="">
        {addressLines.map((line, i) => (
          <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>
        ))}
      </address>
      <a className="btn btn--gold" id="mapBtn" data-reveal="" target="_blank" rel="noopener noreferrer" href={mapsHref}>
        View Location
      </a>
    </section>
  );
}
