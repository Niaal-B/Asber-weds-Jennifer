import { CoupleNames } from './CoupleNames';

/** Scene 1 — cinematic opening overlay with the "Open" button. */
export function Intro({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="intro" id="intro" role="dialog" aria-modal="true" aria-label="Wedding invitation opening">
      {/* starts hidden; GSAP fades it in (useInvitationMotion reveals it when motion is reduced) */}
      <div className="intro__scene" style={{ opacity: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__backdrop" src="/assets/opening-bg.webp" alt="" aria-hidden="true" width={963} height={1633} />
        <div className="intro__stage" id="introFrame" data-fit="" data-fit-max="1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="intro__art" src="/assets/opening-bg.webp" alt="" width={963} height={1633} fetchPriority="high" />
          <div className="fit-box">
            <div className="fit-content intro__content">
              <p className="intro__label">The Wedding of</p>
              <CoupleNames className="intro__names" label />
              <button type="button" className="intro__enter" id="enterBtn" onClick={onEnter}>
                Open
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
