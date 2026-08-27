interface Option {
  value: string;
  label: string;
  caption?: string;
}

interface ChoiceGroupProps {
  name: string;
  options: Option[];
  /** single -> string; multi -> string[] */
  multiple?: boolean;
  value: string | string[];
  onChange: (value: string | string[]) => void;
}

export function ChoiceGroup({
  name,
  options,
  multiple = false,
  value,
  onChange,
}: ChoiceGroupProps) {
  const selected = Array.isArray(value) ? value : [value];

  function toggle(v: string) {
    if (multiple) {
      const set = new Set(selected);
      set.has(v) ? set.delete(v) : set.add(v);
      onChange([...set]);
    } else {
      onChange(v);
    }
  }

  return (
    <div
      className="ds-choices"
      role={multiple ? 'group' : 'radiogroup'}
    >
      {options.map((opt) => {
        const checked = selected.includes(opt.value);
        return (
          <label
            key={opt.value}
            className={`ds-choice ${multiple ? 'ds-choice--check' : 'ds-choice--radio'}`}
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={opt.value}
              checked={checked}
              onChange={() => toggle(opt.value)}
            />
            <span className="ds-choice__mark" aria-hidden="true">
              {checked ? (multiple ? '✓' : '●') : ''}
            </span>
            <span className="ds-choice__body">
              <span className="ds-choice__label">{opt.label}</span>
              {opt.caption && (
                <span className="ds-choice__caption">{opt.caption}</span>
              )}
            </span>
          </label>
        );
      })}
    </div>
  );
}
