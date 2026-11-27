'use client';

import { useCallback, useRef, useState } from 'react';
import { wedding } from '@/content/wedding';
import { useFitText } from '@/lib/useFitText';
import { useInvitationMotion } from '@/lib/useInvitationMotion';
import { Hero } from './Hero';
import { Intro } from './Intro';

/**
 * Client shell: opening overlay, hero + music player, and the page-wide motion.
 * The remaining (static) sections are passed in as children and stay server components.
 */
export function InvitationShell({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState('');
  const noteTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = (msg: string) => {
    setNote(msg);
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNote(''), 4000);
  };

  const playMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setPlaying(true)).catch((err: DOMException) => {
      setPlaying(false);
      if (err?.name !== 'AbortError') {
        console.warn(`[music] Could not play ${wedding.music} —`, err?.message);
        say('Music is unavailable right now.');
      }
    });
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) playMusic();
    else { audio.pause(); setPlaying(false); }
  };

  useFitText();
  const enter = useInvitationMotion(playMusic);

  return (
    <>
      <Intro onEnter={enter} />
      <main id="top">
        <Hero playing={playing} note={note} onToggle={toggleMusic}>
          <audio
            ref={audioRef}
            id="bgm"
            loop
            preload="none"
            src={wedding.music}
            onEnded={() => setPlaying(false)}
            onError={() => setPlaying(false)}
          />
        </Hero>
        {children}
      </main>
    </>
  );
}
