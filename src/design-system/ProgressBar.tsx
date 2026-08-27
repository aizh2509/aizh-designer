interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100);
  return (
    <div
      className="ds-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={label ?? 'Прогресс опроса'}
    >
      <div className="ds-progress__meta">
        <span>{label ?? `Шаг ${current} из ${total}`}</span>
        <span>{pct}%</span>
      </div>
      <div className="ds-progress__track">
        <div className="ds-progress__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
