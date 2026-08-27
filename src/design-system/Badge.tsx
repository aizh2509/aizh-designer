import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'accent' | 'neutral' | 'sage';
}

const TONE_CLASS: Record<NonNullable<BadgeProps['tone']>, string> = {
  accent: '',
  neutral: 'ds-badge--neutral',
  sage: 'ds-badge--sage',
};

export function Badge({ children, tone = 'accent' }: BadgeProps) {
  return <span className={`ds-badge ${TONE_CLASS[tone]}`}>{children}</span>;
}
