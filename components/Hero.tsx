import { wedding } from '@/content/wedding';
import { CoupleNames } from './CoupleNames';
import { MusicPlayer, type MusicPlayerProps } from './MusicPlayer';

/** Scene 2 — hero painting, couple names, date and the vinyl music player. */
export function Hero({ children, ...player }: MusicPlayerProps & { children?: React.ReactNode }) {
  return (
    <section className="hero" id="home" aria-labelledby="heroTitle">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__backdrop" src="/assets/hero-bg.webp" alt="" aria-hidden="true" width={914} height={1600} />
      <div className="hero__stage" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__art" src="/assets/hero-bg.webp" alt="" width={914} height={1600} fetchPriority="high" />
      </div>
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__inner">
        <p className="label hero__label">The Wedding of</p>
        <CoupleNames as="h1" className="names hero__names" id="heroTitle" nameClass="n" />
        <p className="hero__date">
          <time dateTime={wedding.dateISO}>{wedding.dateLong}</time>
        </p>
      </div>

      <div className="hero__anchor">
        <MusicPlayer {...player} />
      </div>
      <a className="hero__scroll" href="#countdown" aria-label="Scroll down to the countdown">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      {children}
    </section>
  );
}
