import { wedding } from '@/content/wedding';

/** Scene 7 — dua / blessing from the family. */
export function Blessing() {
  const { quote, lead, names } = wedding.blessing;
  return (
    <section className="blessing" id="blessing" aria-label="Wedding blessing">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="blessing__orn" src="/assets/gold-emblem.png" alt="" width={560} height={446} loading="lazy" data-reveal="" />
      <blockquote className="blessing__quote" data-reveal="">
        <p>{quote}</p>
      </blockquote>
      <p className="blessing__from" data-reveal="">
        <span className="blessing__lead">{lead}</span>
        <span className="blessing__names">{names}</span>
      </p>
    </section>
  );
}
