import { CHAPTERS } from '../content';

interface ChapterRailProps {
  activeIdx: number;
  theme: 'dark' | 'light';
  hidden: boolean;
  onJump: (id: string) => void;
}

export function ChapterRail({ activeIdx, theme, hidden, onJump }: ChapterRailProps) {
  const active = CHAPTERS[activeIdx] ?? CHAPTERS[0];

  return (
    <aside
      className={`j-rail ${hidden ? 'is-hidden' : ''}`}
      data-theme={theme}
      aria-label="Section index"
    >
      <div className="j-rail__count">
        {active.num} / {String(CHAPTERS.length).padStart(2, '0')}
      </div>
      <div className="j-rail__ticks">
        {CHAPTERS.map((chap, idx) => (
          <button
            key={chap.id}
            type="button"
            className="j-rail__tick"
            style={{ background: 'transparent', border: 'none', padding: 0, color: 'inherit' }}
            aria-label={`Jump to ${chap.name}`}
            aria-current={idx === activeIdx ? 'location' : undefined}
            onClick={() => onJump(chap.id)}
          >
            <i />
            <span className="j-rail__tip">{chap.num} · {chap.name}</span>
          </button>
        ))}
      </div>
      <div className="j-rail__name">{active.name}</div>
    </aside>
  );
}
