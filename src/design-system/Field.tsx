import type { InputHTMLAttributes, ReactNode } from 'react';
import { useId } from 'react';

interface FieldShellProps {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string) => ReactNode;
}

/** Обёртка поля: label + hint + error, связанные по id/aria. */
export function Field({ label, hint, error, children }: FieldShellProps) {
  const id = useId();
  return (
    <div className="ds-field">
      <label className="ds-field__label" htmlFor={id}>
        {label}
      </label>
      {hint && <span className="ds-field__hint">{hint}</span>}
      {children(id)}
      {error && (
        <span className="ds-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  hint?: string;
  error?: string;
  suffix?: string;
}

export function TextField({
  label,
  hint,
  error,
  suffix,
  ...input
}: TextFieldProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <div className="ds-input-wrap">
          <input
            id={id}
            className={`ds-input${suffix ? ' ds-input--with-suffix' : ''}`}
            aria-invalid={error ? 'true' : undefined}
            {...input}
          />
          {suffix && <span className="ds-input-wrap__suffix">{suffix}</span>}
        </div>
      )}
    </Field>
  );
}
