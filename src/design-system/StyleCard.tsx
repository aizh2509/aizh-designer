import type { DesignStyle } from '@/types';

interface StyleCardProps {
  style: DesignStyle;
  checked: boolean;
  /** disabled, когда достигнут лимит выбора и карточка не выбрана. */
  disabled?: boolean;
  onToggle: (id: DesignStyle['id']) => void;
}

export function StyleCard({
  style,
  checked,
  disabled = false,
  onToggle,
}: StyleCardProps) {
  return (
    <label
      className="ds-style-card"
      aria-disabled={disabled && !checked ? 'true' : undefined}
      style={disabled && !checked ? { opacity: 0.5 } : undefined}
    >
      <input
        type="checkbox"
        name="style"
        value={style.id}
        checked={checked}
        disabled={disabled && !checked}
        onChange={() => onToggle(style.id)}
      />
      <span className="ds-style-card__swatch" aria-hidden="true">
        {style.palette.map((c, i) => (
          <span key={i} style={{ background: c }} />
        ))}
      </span>
      <span className="ds-style-card__check" aria-hidden="true">
        ✓
      </span>
      <span className="ds-style-card__body">
        <span className="ds-style-card__name">{style.name}</span>
        <span className="ds-style-card__tagline">{style.tagline}</span>
      </span>
    </label>
  );
}
