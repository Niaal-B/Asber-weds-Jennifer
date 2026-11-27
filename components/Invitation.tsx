import { wedding } from '@/content/wedding';
import { CoupleNames } from './CoupleNames';

const inv = wedding.invitation;

/* eslint-disable @next/next/no-img-element */
const Rule = () => <img className="il il-rule" src="/assets/gold-divider.png" alt="" width={1400} height={178} loading="lazy" />;

/** Scene 4 — formal invitation card. Text sits inside the frame painted into invitation-bg.webp. */
export function Invitation() {
  return (
    <section className="invite" id="invitation" aria-labelledby="inviteTitle">
      <img className="invite__backdrop" src="/assets/invitation-bg.webp" alt="" aria-hidden="true" width={941} height={1672} loading="lazy" />

      <article className="invite__card" id="inviteCard" data-fit="">
        <img className="invite__art" src="/assets/invitation-bg.webp" alt="" width={941} height={1672} loading="lazy" />
        <div className="fit-box">
          <div className="fit-content invite__content">
            <h2 className="il il-bismillah" id="inviteTitle">{inv.bismillah}</h2>

            <div className="il il-parents">
              <p>{inv.hostParents[0]}</p>
              <p className="and" aria-hidden="true">&amp;</p>
              <p>{inv.hostParents[1]}</p>
            </div>

            <Rule />

            <p className="il il-wording">{inv.wording}</p>

            <CoupleNames className="il il-names" label />

            <p className="il il-parentsbride">
              D/O: {inv.brideParents[0]} <span className="amp-s">&amp;</span> {inv.brideParents[1]}
            </p>

            <Rule />

            <p className="il il-date">
              <span className="nikah">{inv.ceremony}</span>
              <span className="day">{wedding.weekday}</span>
              <time dateTime={wedding.eventISO}>{wedding.dateShort}</time>
            </p>
            <p className="il il-time">{wedding.time}</p>

            <Rule />

            <address className="il il-venue">
              <span className="v-label">Venue</span>
              <span className="v-name">{inv.venueLine1}</span>
              <span className="v-addr">{inv.venueLine2}</span>
            </address>
          </div>
        </div>
      </article>
    </section>
  );
}
