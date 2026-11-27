'use client';

import { useEffect } from 'react';

/**
 * Shrinks the text inside every [data-fit] frame until it fits the frame's open area.
 * Same algorithm as the reference site: start at data-fit-max (default 1.3) and
 * step --fit down by 0.02 until the content fits.
 */
function fitAll() {
  document.querySelectorAll<HTMLElement>('[data-fit]').forEach((wrap) => {
    const box = wrap.querySelector<HTMLElement>('.fit-box');
    const content = wrap.querySelector<HTMLElement>('.fit-content');
    if (!box || !content || !box.clientHeight) return;
    let fit = parseFloat(wrap.dataset.fitMax ?? '') || 1.3;
    content.style.setProperty('--fit', String(fit));
    let guard = 0;
    while (
      guard++ < 60 &&
      fit > 0.5 &&
      (content.offsetHeight > box.clientHeight * 0.97 || content.scrollWidth > box.clientWidth + 1)
    ) {
      fit = Math.round((fit - 0.02) * 1000) / 1000;
      content.style.setProperty('--fit', String(fit));
    }
  });
}

export function useFitText() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(fitAll, 120);
    };
    fitAll();
    document.fonts?.ready.then(fitAll);
    window.addEventListener('resize', onResize);
    window.addEventListener('load', fitAll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', fitAll);
    };
  }, []);
}
