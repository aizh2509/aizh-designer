interface SliderProps {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  format?: (v: number) => string;
  onChange: (value: number) => void;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  format,
  onChange,
}: SliderProps) {
  const shown = format ? format(value) : value.toLocaleString('ru-RU');
  return (
    <div className="ds-slider">
      {label && <span className="ds-field__label">{label}</span>}
      <div className="ds-slider__value">
        {shown}
        {unit && <small>{unit}</small>}
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        aria-label={label}
        aria-valuetext={`${shown}${unit ? ` ${unit}` : ''}`}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="ds-slider__scale">
        <span>
          {(format ? format(min) : min.toLocaleString('ru-RU'))}
          {unit ? ` ${unit}` : ''}
        </span>
        <span>
          {(format ? format(max) : max.toLocaleString('ru-RU'))}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
    </div>
  );
}
