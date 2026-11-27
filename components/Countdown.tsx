'use client';

import { useEffect, useState } from 'react';
import { wedding } from '@/content/wedding';

const target = new Date(wedding.eventISO).getTime();
const pad = (n: number) => String(n).padStart(2, '0');

function remaining() {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return { d: pad(Math.floor(s / 86400)), h: pad(Math.floor((s % 86400) / 3600)), m: pad(Math.floor((s % 3600) / 60)), s: pad(s % 60) };
}

/** Scene 3 — live countdown to the ceremony. */
export function Countdown() {
  // "00" on the server; the real values arrive on mount (avoids a hydration mismatch).
  const [left, setLeft] = useState<ReturnType<typeof remaining> | 'pending'>('pending');

  useEffect(() => {
    const tick = () => {
      const r = remaining();
      setLeft(r);
      return r !== null;
    };
    if (!tick()) return;
    const id = setInterval(() => { if (!tick()) clearInterval(id); }, 1000);
    return () => clearInterval(id);
  }, []);

  const done = left === null;
  const v = left === 'pending' || left === null ? { d: '00', h: '00', m: '00', s: '00' } : left;
  const units = [
    ['cdDays', v.d, 'Days'],
    ['cdHours', v.h, 'Hours'],
    ['cdMinutes', v.m, 'Minutes'],
    ['cdSeconds', v.s, 'Seconds'],
  ] as const;

  return (
    <section className="count" id="countdown" aria-labelledby="countTitle">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="count__divider" src="/assets/gold-divider.png" alt="" width={1400} height={178} loading="lazy" data-reveal="" />
      <h2 className="script-h" id="countTitle" data-reveal="">Counting Days</h2>
      <div className="count__grid" id="countGrid" role="timer" aria-label="Time remaining until the wedding" data-reveal="" hidden={done}>
        {units.map(([id, value, cap], i) => (
          <Unit key={id} id={id} value={value} cap={cap} sep={i > 0} />
        ))}
      </div>
      <p className="count__done" id="countDone" hidden={!done}>
        The celebration has begun. Thank you for your prayers and blessings.
      </p>
    </section>
  );
}

function Unit({ id, value, cap, sep }: { id: string; value: string; cap: string; sep: boolean }) {
  return (
    <>
      {sep && <span className="sep" aria-hidden="true">:</span>}
      <div className="unit">
        <span className="num" id={id}>{value}</span>
        <span className="cap">{cap}</span>
      </div>
    </>
  );
}
