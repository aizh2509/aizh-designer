import {
  Badge,
  ChoiceGroup,
  Slider,
  Stepper,
  StyleCard,
  TextField,
} from '@/design-system';
import { DESIGN_STYLES } from '@/data/styles';
import { REGIONS } from '@/data/regions';
import type { SurveyStepDef } from '@/data/surveySteps';
import type {
  AgeBand,
  PetKind,
  PropertyType,
  StyleId,
  SurveyAnswers,
} from '@/types';

const MAX_STYLES = 2;

interface Props {
  def: SurveyStepDef;
  answers: SurveyAnswers;
  patch: (next: Partial<SurveyAnswers>) => void;
}

const kztFormat = (v: number) =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(v);

export function SurveyStep({ def, answers, patch }: Props) {
  return (
    <div className="survey-step">
      <div className="survey-step__eyebrow">
        <Badge tone="neutral">{def.eyebrow}</Badge>
      </div>
      <h1 className="survey-step__title">{def.title}</h1>
      {def.hint && <p className="survey-step__hint">{def.hint}</p>}

      <div className="survey-step__control">
        <Control def={def} answers={answers} patch={patch} />
      </div>
    </div>
  );
}

function Control({ def, answers, patch }: Props) {
  switch (def.field) {
    case 'slider':
      return (
        <Slider
          value={answers.areaSqm ?? def.min ?? 0}
          min={def.min ?? 0}
          max={def.max ?? 100}
          step={def.step}
          unit={def.unit}
          onChange={(v) => patch({ areaSqm: v })}
        />
      );

    case 'number':
      return (
        <TextField
          label={def.title}
          type="number"
          inputMode="numeric"
          min={def.min}
          max={def.max}
          suffix={def.unit}
          value={answers.windowsCount ?? ''}
          onChange={(e) =>
            patch({
              windowsCount:
                e.target.value === '' ? undefined : Number(e.target.value),
            })
          }
        />
      );

    case 'stepper':
      return (
        <Stepper
          value={answers.residentsCount ?? def.min ?? 1}
          min={def.min}
          max={def.max}
          unit={def.unit}
          onChange={(v) => patch({ residentsCount: v })}
        />
      );

    case 'range':
      return (
        <Slider
          value={answers.budgetExpectation ?? def.min ?? 0}
          min={def.min ?? 0}
          max={def.max ?? 100}
          step={def.step}
          unit={def.unit}
          format={kztFormat}
          onChange={(v) => patch({ budgetExpectation: v })}
        />
      );

    case 'single-select': {
      const options =
        def.id === 'region'
          ? REGIONS.map((r) => ({ value: r.id, label: r.city }))
          : def.options ?? [];
      const value =
        def.id === 'region'
          ? answers.regionId ?? ''
          : answers.propertyType ?? '';
      return (
        <ChoiceGroup
          name={def.id}
          options={options}
          value={value}
          onChange={(v) =>
            def.id === 'region'
              ? patch({ regionId: v as string })
              : patch({ propertyType: v as PropertyType })
          }
        />
      );
    }

    case 'multi-select':
      return (
        <ChoiceGroup
          name={def.id}
          multiple
          options={def.options ?? []}
          value={answers.residentAges}
          onChange={(v) => patch({ residentAges: v as AgeBand[] })}
        />
      );

    case 'style-cards': {
      const selected = answers.preferredStyles;
      const atLimit = selected.length >= MAX_STYLES;
      const toggle = (id: StyleId) => {
        const set = new Set(selected);
        set.has(id) ? set.delete(id) : set.add(id);
        patch({ preferredStyles: [...set].slice(0, MAX_STYLES) });
      };
      return (
        <div className="ds-style-grid">
          {DESIGN_STYLES.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              checked={selected.includes(style.id)}
              disabled={atLimit}
              onToggle={toggle}
            />
          ))}
        </div>
      );
    }

    case 'boolean-with-detail':
      return (
        <div className="survey-boolean">
          <div className="survey-boolean__row">
            <button
              type="button"
              className={`ds-btn ${answers.hasPets ? '' : 'ds-btn--secondary'}`}
              onClick={() => patch({ hasPets: true })}
            >
              Да
            </button>
            <button
              type="button"
              className={`ds-btn ${
                !answers.hasPets ? '' : 'ds-btn--secondary'
              }`}
              onClick={() => patch({ hasPets: false, petKinds: [] })}
            >
              Нет
            </button>
          </div>
          {answers.hasPets && (
            <ChoiceGroup
              name="petKinds"
              multiple
              options={def.options ?? []}
              value={answers.petKinds}
              onChange={(v) => patch({ petKinds: v as PetKind[] })}
            />
          )}
        </div>
      );

    default:
      return null;
  }
}
