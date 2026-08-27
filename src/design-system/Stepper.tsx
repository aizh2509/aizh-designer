interface StepperProps {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function Stepper({
  label,
  value,
  min = 0,
  max = 99,
  step = 1,
  unit,
  onChange,
}: StepperProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <div className="ds-field">
      {label && <span className="ds-field__label">{label}</span>}
      <div
        className="ds-stepper"
        role="group"
        aria-label={label ?? 'Счётчик'}
      >
        <button
          type="button"
          className="ds-stepper__btn"
          aria-label="Уменьшить"
          disabled={value <= min}
          onClick={() => onChange(clamp(value - step))}
        >
          −
        </button>
        <span className="ds-stepper__value" aria-live="polite">
          {value}
          {unit ? ` ${unit}` : ''}
        </span>
        <button
          type="button"
          className="ds-stepper__btn"
          aria-label="Увеличить"
          disabled={value >= max}
          onClick={() => onChange(clamp(value + step))}
        >
          +
        </button>
      </div>
    </div>
  );
}
