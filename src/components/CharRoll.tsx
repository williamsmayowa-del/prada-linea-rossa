export function CharRoll({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span className={`char-track ${className}`.trim()} aria-hidden="true">
      {Array.from(label).map((ch, idx) => (
        <span key={idx} style={{ '--i': idx } as React.CSSProperties}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}
