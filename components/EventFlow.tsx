import { wedding, type TimelineEvent } from '@/content/wedding';

/* eslint-disable @next/next/no-img-element */

/** Scene 6 — vertical timeline; items alternate left / right via CSS nth-child. */
export function EventFlow() {
  return (
    <section className="flow" id="events" aria-labelledby="flowTitle">
      <img className="flow__backdrop" src="/assets/event-bg.webp" alt="" aria-hidden="true" width={928} height={1600} loading="lazy" />
      <div className="flow__stage">
        <img className="flow__art" src="/assets/event-bg.webp" alt="" aria-hidden="true" width={928} height={1600} loading="lazy" />
        <div className="flow__inner">
          <h2 className="script-h script-h--dark" id="flowTitle" data-reveal="">Event Flow</h2>
          <ol className="timeline" id="timeline">
            {wedding.events.map((ev) => <TimelineItem key={ev.title} {...ev} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ title, icon, time, date, place }: TimelineEvent) {
  return (
    <li className="tl-item">
      <div className="tl-art">
        <img className="tl-icon" src={icon.src} alt={icon.alt} width={icon.width} height={icon.height} loading="lazy" />
      </div>
      <svg className="tl-heart" viewBox="0 0 24 22" aria-hidden="true" focusable="false">
        <path d="M12 21C5 15.5 1.5 12 1.5 7.6 1.5 4.4 3.9 2 7 2c2 0 3.9 1 5 2.8C13.1 3 15 2 17 2c3.1 0 5.5 2.4 5.5 5.6 0 4.4-3.5 7.9-10.5 13.4z" fill="currentColor" />
      </svg>
      <div className="tl-text">
        {time && <p className="tl-time">{time}</p>}
        <h3 className="tl-title">{title}</h3>
        {date && <p className="tl-date">{date}</p>}
        {place && <p className="tl-place">{place}</p>}
      </div>
    </li>
  );
}
