'use client';

import { wedding } from '@/content/wedding';
import { CoupleNames } from './CoupleNames';

/* eslint-disable @next/next/no-img-element */

/** Scene 8 — save the date, contacts and back-to-top. */
export function Closing() {
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section className="closing" id="rsvp" aria-labelledby="stdTitle">
      <div className="bg" aria-hidden="true">
        <img src="/assets/countryside.webp" alt="" width={1672} height={941} loading="lazy" />
      </div>
      <div className="closing__veil" aria-hidden="true" />

      <div className="closing__inner">
        <h2 className="label label--lg" id="stdTitle" data-reveal="">Save the Date</h2>
        <CoupleNames className="names closing__names" nameClass="n" reveal label />
        <p className="closing__date" data-reveal="">
          <time dateTime={wedding.dateISO}>{wedding.dateLong}</time>
        </p>
        <img className="closing__rule" src="/assets/gold-divider.png" alt="" width={1400} height={178} loading="lazy" data-reveal="" />

        {wedding.rsvpUrl && (
          <div className="rsvp" data-reveal="">
            <a className="btn btn--dark" id="rsvpBtn" href={wedding.rsvpUrl} target="_blank" rel="noopener noreferrer">RSVP</a>
          </div>
        )}

        <div className="contact" data-reveal="">
          <h3 className="contact__title">Contact</h3>
          <ul className="contact__list">
            {wedding.contacts.map((c) => (
              <li className="contact__item" key={c.tel}>
                <span className="contact__num">{c.display}</span>
                <span className="contact__actions">
                  <a className="btn btn--ghost btn--sm" href={`tel:${c.tel}`}>Call</a>
                  <a className="btn btn--ghost btn--sm" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button type="button" className="btn btn--dark" id="toTop" onClick={toTop}>Back to Top</button>
      </div>
    </section>
  );
}
