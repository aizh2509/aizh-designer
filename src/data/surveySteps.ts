/* ============================================================================
   Конфигурация шагов опроса предпочтений (PRD §7.1, §8).
   Опрос — immersive-флоу: один блок вопросов на экран (PRD §10).
   На Этапе 0 описываем структуру и типы ввода; адаптивная логика (§7.1)
   вынесена в поле `visibleWhen` и пока применяется только для примера.
   ========================================================================== */

import type { SurveyAnswers } from '@/types';

export type FieldKind =
  | 'number'
  | 'slider'
  | 'stepper'
  | 'single-select'
  | 'style-cards'
  | 'multi-select'
  | 'boolean-with-detail'
  | 'range';

export interface SurveyStepDef {
  /** Ключ шага, совпадает с номером вопроса PRD §8. */
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  hint?: string;
  field: FieldKind;
  /** Обязателен ли ответ для перехода дальше. */
  required: boolean;
  /** Пример адаптивной логики (§7.1): показывать шаг только при условии. */
  visibleWhen?: (a: SurveyAnswers) => boolean;
  /** Опции для *-select полей. */
  options?: { value: string; label: string; caption?: string }[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export const SURVEY_STEPS: SurveyStepDef[] = [
  {
    id: 'area',
    index: 1,
    eyebrow: 'Помещение',
    title: 'Какая площадь помещения?',
    hint: 'Общая площадь по документам. Позже можно уточнить по комнатам.',
    field: 'slider',
    required: true,
    min: 15,
    max: 500,
    step: 1,
    unit: 'м²',
  },
  {
    id: 'propertyType',
    index: 2,
    eyebrow: 'Помещение',
    title: 'Что это за помещение?',
    hint: 'От типа зависит логика зонирования и подбора.',
    field: 'single-select',
    required: true,
    options: [
      { value: 'apartment-studio', label: 'Квартира-студия' },
      { value: 'apartment-1', label: '1-комнатная квартира' },
      { value: 'apartment-2', label: '2-комнатная квартира' },
      { value: 'apartment-3', label: '3-комнатная квартира' },
      { value: 'apartment-4plus', label: '4+ комнатная квартира' },
      { value: 'house', label: 'Частный дом' },
      { value: 'commercial', label: 'Коммерческое помещение' },
    ],
  },
  {
    id: 'styles',
    index: 3,
    eyebrow: 'Эстетика',
    title: 'Какой стиль вам ближе?',
    hint: 'Можно выбрать до двух. Или пропустить — подберём сами.',
    field: 'style-cards',
    required: false,
  },
  {
    id: 'residents',
    index: 4,
    eyebrow: 'Люди',
    title: 'Сколько человек будет жить?',
    field: 'stepper',
    required: true,
    min: 1,
    max: 10,
    step: 1,
    unit: 'чел.',
  },
  {
    id: 'ages',
    index: 5,
    eyebrow: 'Люди',
    title: 'Возраст проживающих',
    hint: 'Влияет на зонирование и выбор безопасных материалов.',
    field: 'multi-select',
    required: false,
    options: [
      { value: '0-6', label: '0–6 лет' },
      { value: '7-12', label: '7–12 лет' },
      { value: '13-17', label: '13–17 лет' },
      { value: '18-35', label: '18–35 лет' },
      { value: '36-60', label: '36–60 лет' },
      { value: '60+', label: '60+ лет' },
    ],
  },
  {
    id: 'windows',
    index: 6,
    eyebrow: 'Помещение',
    title: 'Сколько окон в помещении?',
    hint: 'Влияет на сценарии освещения и расстановку.',
    field: 'number',
    required: false,
    min: 0,
    max: 30,
    step: 1,
    unit: 'шт.',
  },
  {
    id: 'pets',
    index: 7,
    eyebrow: 'Быт',
    title: 'Есть домашние животные?',
    hint: 'Подберём износостойкие и гипоаллергенные покрытия.',
    field: 'boolean-with-detail',
    required: false,
    options: [
      { value: 'cat', label: 'Кошка' },
      { value: 'dog', label: 'Собака' },
      { value: 'other', label: 'Другое' },
    ],
  },
  {
    id: 'budget',
    index: 8,
    eyebrow: 'Бюджет',
    title: 'Ожидания по бюджету',
    hint: 'Необязательно. Поможет ранжировать рекомендации.',
    field: 'range',
    required: false,
    min: 500_000,
    max: 60_000_000,
    step: 100_000,
    unit: '₸',
  },
  {
    id: 'region',
    index: 9,
    eyebrow: 'Регион',
    title: 'В каком городе ремонт?',
    hint: 'Нужно для расчёта бюджета по региональным ценам.',
    field: 'single-select',
    required: true,
    // options подставляются из data/regions.ts в компоненте
  },
];

export const TOTAL_STEPS = SURVEY_STEPS.length;
