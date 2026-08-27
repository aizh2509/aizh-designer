import { useCallback, useEffect, useState } from 'react';

import type { SurveyAnswers } from '@/types';

const STORAGE_KEY = 'aizh:survey:draft';

export const EMPTY_ANSWERS: SurveyAnswers = {
  preferredStyles: [],
  residentAges: [],
  hasPets: false,
  petKinds: [],
};

interface Persisted {
  answers: SurveyAnswers;
  stepIndex: number;
  savedAt: string;
}

function load(): Persisted | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Persisted;
  } catch {
    return null;
  }
}

/**
 * Состояние опроса с автосохранением черновика (PRD §7.1:
 * сохранение промежуточных ответов, защита от потери данных при обрыве сессии).
 */
export function useSurveyState() {
  const [restored] = useState(load);
  const [answers, setAnswers] = useState<SurveyAnswers>(
    restored?.answers ?? EMPTY_ANSWERS,
  );
  const [stepIndex, setStepIndex] = useState(restored?.stepIndex ?? 0);

  useEffect(() => {
    const payload: Persisted = {
      answers,
      stepIndex,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* хранилище недоступно — работаем без черновика */
    }
  }, [answers, stepIndex]);

  const patch = useCallback((next: Partial<SurveyAnswers>) => {
    setAnswers((prev) => ({ ...prev, ...next }));
  }, []);

  const reset = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setStepIndex(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* no-op */
    }
  }, []);

  return {
    answers,
    patch,
    reset,
    stepIndex,
    setStepIndex,
    hadDraft: Boolean(restored),
    draftSavedAt: restored?.savedAt ?? null,
  };
}
