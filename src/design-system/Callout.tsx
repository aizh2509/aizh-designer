import type { ReactNode } from 'react';

interface CalloutProps {
  children: ReactNode;
  tone?: 'info' | 'warning';
  icon?: ReactNode;
}

export function Callout({ children, tone = 'info', icon = 'ⓘ' }: CalloutProps) {
  return (
    <div className={`ds-callout${tone === 'warning' ? ' ds-callout--warning' : ''}`}>
      <span className="ds-callout__icon" aria-hidden="true">
        {icon}
      </span>
      <div>{children}</div>
    </div>
  );
}
