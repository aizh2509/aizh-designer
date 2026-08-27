/* ============================================================================
   Справочник норм расхода материалов (PRD §7.4). ДЕМО-данные.
   На проде — управляемая БД, редактируемая без изменения кода (PRD §7.4).
   Значения ориентировочные, для демонстрации работы движка расчёта.
   ========================================================================== */

import type { ConsumptionNorm } from '@/types';

export const CONSUMPTION_NORMS: ConsumptionNorm[] = [
  // --- Черновые ------------------------------------------------------------
  {
    id: 'screed',
    group: 'rough',
    material: 'Стяжка пола',
    recommendedType: 'Полусухая, толщина ~50 мм',
    unit: 'мешок (25 кг)',
    perUnit: 1.8,
    base: 'floor-area',
    note: 'На 1 м² при толщине 50 мм',
  },
  {
    id: 'plaster',
    group: 'rough',
    material: 'Штукатурка стен',
    recommendedType: 'Гипсовая, слой ~15 мм',
    unit: 'мешок (30 кг)',
    perUnit: 0.5,
    base: 'wall-area',
  },
  {
    id: 'putty',
    group: 'rough',
    material: 'Шпаклёвка',
    recommendedType: 'Финишная, 2 слоя',
    unit: 'мешок (25 кг)',
    perUnit: 0.09,
    base: 'wall-area',
  },
  {
    id: 'primer',
    group: 'rough',
    material: 'Грунтовка',
    recommendedType: 'Глубокого проникновения',
    unit: 'л',
    perUnit: 0.3,
    base: 'wall-area',
  },
  {
    id: 'wiring',
    group: 'rough',
    material: 'Электрика (кабель, подрозетники)',
    recommendedType: 'ВВГнг 3×2.5 / 3×1.5',
    unit: 'м. п.',
    perUnit: 4.5,
    base: 'floor-area',
    note: 'Ориентир на 1 м² площади помещения',
  },
  {
    id: 'plumbing-rough',
    group: 'rough',
    material: 'Сантехразводка',
    recommendedType: 'PPR / сшитый полиэтилен',
    unit: 'точка',
    perUnit: 0.05,
    base: 'floor-area',
    note: 'Кол-во точек ~ площади; уточняется по санузлам',
  },
  {
    id: 'ceiling-rough',
    group: 'rough',
    material: 'Черновой потолок (ГКЛ)',
    recommendedType: 'ГКЛ 9.5 мм + профиль',
    unit: 'лист (1.2×2.5 м)',
    perUnit: 0.36,
    base: 'floor-area',
  },

  // --- Чистовые ----------------------------------------------------------
  {
    id: 'floor-finish',
    group: 'finish',
    material: 'Напольное покрытие',
    recommendedType: 'Зависит от стиля (доска / керамогранит / ламинат)',
    unit: 'м²',
    perUnit: 1.07,
    base: 'floor-area',
    note: 'С учётом подрезки ~7%',
  },
  {
    id: 'wall-finish',
    group: 'finish',
    material: 'Настенное покрытие',
    recommendedType: 'Краска / обои / декоративная штукатурка',
    unit: 'м²',
    perUnit: 1.1,
    base: 'wall-area',
  },
  {
    id: 'ceiling-finish',
    group: 'finish',
    material: 'Потолочная система',
    recommendedType: 'Натяжной / окраска ГКЛ',
    unit: 'м²',
    perUnit: 1.05,
    base: 'floor-area',
  },
  {
    id: 'doors',
    group: 'finish',
    material: 'Межкомнатные двери',
    recommendedType: 'Комплект с коробкой и фурнитурой',
    unit: 'шт.',
    perUnit: 1,
    base: 'room',
    note: '≈ по одной на комнату',
  },
  {
    id: 'plumbing-fixtures',
    group: 'finish',
    material: 'Сантехника (комплект)',
    recommendedType: 'Смеситель, унитаз, раковина, душ/ванна',
    unit: 'комплект',
    perUnit: 1,
    base: 'sqm',
    note: '1 комплект на квартиру + доп. по числу санузлов',
  },
  {
    id: 'lighting',
    group: 'finish',
    material: 'Освещение',
    recommendedType: 'Светильники, споты, подсветка',
    unit: 'точка',
    perUnit: 0.12,
    base: 'floor-area',
  },
];

export const NORMS_UPDATED_AT = '2026-08-20';
