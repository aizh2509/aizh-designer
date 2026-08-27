import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { ProgressBar } from '@/design-system';
import { SURVEY_STEPS } from '@/data/surveySteps';
import type { SurveyAnswers } from '@/types';
import { SurveyStep } from './SurveyStep';
import { useSurveyState } from './useSurveyState';
import './survey.css';

/** Проверка «на шаг можно ответить дальше» — для обязательных шагов (PRD §7.1). */
function isStepAnswered(stepId: string, a: SurveyAnswers): boolean {
  switch (stepId) {
    case 'area':
      return typeof a.areaSqm === 'number' && a.areaSqm > 0;
    case 'propertyType':
      return Boolean(a.propertyType);
    case 'residents':
      return typeof a.residentsCount === 'number' && a.residentsCount >= 1;
    case 'region':
      return Boolean(a.regionId);
    default:
      return true; // необязательные шаги
  }
}

export function SurveyFlow() {
  const navigate = useNavigate();
  const { answers, patch, reset, stepIndex, setStepIndex } = useSurveyState();

  // Здесь позже включится адаптивная логика (PRD §7.1): фильтрация по visibleWhen.
  const steps = useMemo(
    () => SURVEY_STEPS.filter((s) => !s.visibleWhen || s.visibleWhen(answers)),
    [answers],
  );

  const total = steps.length;
  const isDone = stepIndex >= total;
  const current = steps[Math.min(stepIndex, total - 1)];

  const canAdvance = isDone
    ? true
    : !current.required || isStepAnswered(current.id, answers);

  function next() {
    setStepIndex((i) => Math.min(i + 1, total));
  }
  function prev() {
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  return (
    <div className="survey">
      <div className="survey__topbar">
        <Link
          to="/"
          className="brand"
          aria-label="Aizh_дизайнер, на главную"
        >
          <span className="brand__mark">Aizh</span>
          <span className="brand__suffix">_дизайнер</span>
        </Link>

        {!isDone && (
          <ProgressBar
            current={stepIndex + 1}
            total={total}
            label={`Шаг ${stepIndex + 1} из ${total} · ${current.eyebrow}`}
          />
        )}

        <Link to="/" className="survey__exit">
          Выйти
        </Link>
      </div>

      <div className="survey__stage">
        {isDone ? (
          <div className="survey-step survey-done">
            <h2>Спасибо! Ответы собраны</h2>
            <p>
              На следующих этапах здесь подключится движок рекомендаций
              (планировка, стиль, материалы, бюджет) и переход к отчёту. Пока
              это каркас флоу — ответы сохранены в черновике.
            </p>
            <div className="hero__actions" style={{ justifyContent: 'center' }}>
              <Link to="/report" className="ds-btn ds-btn--lg">
                Открыть макет отчёта
              </Link>
              <button
                type="button"
                className="ds-btn ds-btn--secondary"
                onClick={() => {
                  reset();
                }}
              >
                Пройти заново
              </button>
            </div>
          </div>
        ) : (
          <SurveyStep def={current} answers={answers} patch={patch} />
        )}
      </div>

      {!isDone && (
        <div className="survey__footer">
          <button
            type="button"
            className="ds-btn ds-btn--ghost"
            onClick={stepIndex === 0 ? () => navigate('/') : prev}
          >
            ← Назад
          </button>

          <span className="survey__footer-hint">
            {current.required
              ? 'Обязательный шаг'
              : 'Можно пропустить'}
          </span>

          <button
            type="button"
            className="ds-btn"
            aria-disabled={!canAdvance}
            disabled={!canAdvance}
            onClick={next}
          >
            {stepIndex === total - 1 ? 'Завершить' : 'Далее →'}
          </button>
        </div>
      )}
    </div>
  );
}
