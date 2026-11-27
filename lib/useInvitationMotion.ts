'use client';

import { useCallback, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

/**
 * Opening sequence, hero entrance and scroll reveals — a 1:1 port of the reference
 * site's GSAP code (same eases, durations, offsets and trigger positions).
 * Returns the "Open" handler.
 */
export function useInvitationMotion(playMusic: () => void) {
  const playRef = useRef(playMusic);
  playRef.current = playMusic;
  const enterRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const intro = document.getElementById('intro')!;
    const enterBtn = document.getElementById('enterBtn') as HTMLButtonElement;
    const scene = intro.querySelector<HTMLElement>('.intro__scene')!;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let entered = false;

    root.classList.add('is-locked');

    const finishIntro = () => {
      intro.classList.add('is-gone');
      intro.setAttribute('aria-hidden', 'true');
      root.classList.remove('is-locked');
      window.scrollTo(0, 0);
      timers.push(setTimeout(() => { intro.style.display = 'none'; enterBtn.blur(); }, 1100));
      document.getElementById('heroTitle')?.setAttribute('tabindex', '-1');
    };

    const ctx = gsap.context(() => {});

    const heroIn = () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.hero__label', { opacity: 1, y: 0, duration: 1 })
        .to('.hero__names .n, .hero__names .amp', { opacity: 1, y: 0, duration: 1.2, stagger: 0.18 }, '-=0.6')
        .to('.hero__date', { opacity: 1, y: 0, duration: 1 }, '-=0.7')
        .to('.player', { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
        .to('.hero__scroll', { opacity: 1, duration: 1 }, '-=0.4');
      return tl;
    };

    enterRef.current = () => {
      if (entered) return;
      entered = true;
      playRef.current(); // allowed: this is a user gesture

      if (reduced) {
        finishIntro();
        return;
      }
      intro.style.transition = 'none'; // GSAP drives the fade
      ctx.add(() => {
        gsap.timeline({ defaults: { ease: 'power2.inOut' } })
          .to('.intro__content', { opacity: 0, y: -10, duration: 0.9 })
          .add(() => { root.classList.remove('is-locked'); window.scrollTo(0, 0); }, '<0.2')
          .to('#intro', {
            opacity: 0,
            duration: 1,
            onComplete: () => { intro.classList.add('is-gone'); intro.style.display = 'none'; },
          }, '-=0.5')
          .add(heroIn(), '-=0.7');
      });
      intro.setAttribute('aria-hidden', 'true');
    };

    if (reduced) {
      scene.style.opacity = '1'; // everything stays visible and static
    } else {
      ctx.add(() => {
        /* --- Scene 1 intro sequence --- */
        gsap.set(['.intro__label', '.intro__names span', '.intro__enter'], { opacity: 0, y: 14 });
        gsap.set('.intro__scene', { opacity: 0 });
        gsap.timeline({ defaults: { ease: 'power2.out' }, delay: 0.2 })
          .to('.intro__scene', { opacity: 1, duration: 1.6 })
          .to('.intro__label', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
          .to('.intro__names span', { opacity: 1, y: 0, duration: 1.1, stagger: 0.22 }, '-=0.5')
          .to('.intro__enter', { opacity: 1, y: 0, duration: 0.9 }, '-=0.3');

        /* --- Hero starting state (revealed on Open) --- */
        gsap.set('.hero__scroll', { opacity: 0 });
        gsap.set(['.hero__label', '.hero__names .n', '.hero__names .amp', '.hero__date', '.player'], { opacity: 0, y: 22 });

        /* --- Parallax on the countryside painting --- */
        $$('.closing .bg img').forEach((img) => {
          gsap.fromTo(img, { yPercent: -4 }, {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });

        /* --- Generic reveals --- */
        $$('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            opacity: 0, y: 26, duration: 1.1, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });

        /* --- Invitation: card, then lines in order --- */
        const inv = document.getElementById('inviteCard');
        gsap.from(inv, {
          opacity: 0, y: 40, scale: 0.97, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: inv, start: 'top 85%', once: true },
        });
        gsap.from('.il', {
          opacity: 0, y: 14, duration: 0.9, ease: 'power2.out', stagger: 0.12, delay: 0.35,
          scrollTrigger: { trigger: inv, start: 'top 70%', once: true },
        });

        /* --- Venue illustration entrance --- */
        gsap.from('[data-venue-art]', {
          opacity: 0, y: 34, scale: 0.96, duration: 1.5, ease: 'power2.out',
          scrollTrigger: { trigger: '[data-venue-art]', start: 'top 88%', once: true },
        });

        /* --- Timeline items stagger in --- */
        $$('.tl-item').forEach((item) => {
          gsap.from($$('.tl-art, .tl-heart, .tl-text', item), {
            opacity: 0, y: 22, duration: 0.9, ease: 'power2.out', stagger: 0.12,
            scrollTrigger: { trigger: item, start: 'top 88%', once: true },
          });
        });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') refresh();
    else window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      timers.forEach(clearTimeout);
      ctx.revert();
      root.classList.remove('is-locked');
    };
  }, []);

  return useCallback(() => enterRef.current(), []);
}
