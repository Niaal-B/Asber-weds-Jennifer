export type MusicPlayerProps = { playing: boolean; note: string; onToggle: () => void };

/** Vinyl record button with tonearm; spins while the background music plays. */
export function MusicPlayer({ playing, note, onToggle }: MusicPlayerProps) {
  const on = playing ? ' is-playing' : '';
  return (
    <div className={`player${on}`}>
      <svg className="tonearm" id="tonearm" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <circle cx="84" cy="12" r="8" fill="#B89B6A" stroke="#392B20" strokeWidth="1.5" />
        <path d="M84 12 L74 52 L58 76" fill="none" stroke="#E9D6B0" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="49" y="72" width="14" height="8" rx="2" transform="rotate(-30 56 76)" fill="#B89B6A" stroke="#392B20" strokeWidth="1.2" />
      </svg>
      <button
        type="button"
        className={`vinyl${on}`}
        id="musicBtn"
        aria-pressed={playing}
        aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}
        onClick={onToggle}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vinyl__disc" src="/assets/vinyl-record.png" alt="" width={640} height={632} />
        <span className="vinyl__icon" aria-hidden="true">
          <svg className="i-play" viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          <svg className="i-pause" viewBox="0 0 24 24" focusable="false"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor" /></svg>
        </span>
      </button>
      <p className="player__note" id="musicNote" role="status" aria-live="polite">{note}</p>
    </div>
  );
}
