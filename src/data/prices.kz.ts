/* ============================================================================
   Справочник цен по РК (PRD §7.5). ДЕМО-данные в тенге (KZT).
   Базовые цены до регионального коэффициента (см. data/regions.ts).
   Вилка: economy / standard / premium.
   На проде — управляемая БД + регламент обновления (PRD §15).
   ========================================================================== */

import type { PriceEntry } from '@/types';

const U = '2026-08-20'; // дата актуализации демо-справочника

export const PRICES_KZ: PriceEntry[] = [
  // --- Черновые материалы ---------------------------------------------
  {
    id: 'p-screed',
    category: 'rough-material',
    name: 'Смесь для стяжки пола',
    unit: 'мешок (25 кг)',
    priceKzt: { economy: 1900, standard: 2400, premium: 3200 },
    updatedAt: U,
  },
  {
    id: 'p-plaster',
    category: 'rough-material',
    name: 'Штукатурка гипсовая',
    unit: 'мешок (30 кг)',
    priceKzt: { economy: 2600, standard: 3200, premium: 4100 },
    updatedAt: U,
  },
  {
    id: 'p-putty',
    category: 'rough-material',
    name: 'Шпаклёвка финишная',
    unit: 'мешок (25 кг)',
    priceKzt: { economy: 3200, standard: 4200, premium: 5600 },
    updatedAt: U,
  },
  {
    id: 'p-primer',
    category: 'rough-material',
    name: 'Грунтовка глубокого проникновения',
    unit: 'л',
    priceKzt: { economy: 500, standard: 750, premium: 1100 },
    updatedAt: U,
  },
  {
    id: 'p-cable',
    category: 'rough-material',
    name: 'Кабель ВВГнг + подрозетники',
    unit: 'м. п.',
    priceKzt: { economy: 420, standard: 620, premium: 900 },
    updatedAt: U,
  },
  {
    id: 'p-gkl',
    category: 'rough-material',
    name: 'ГКЛ + профиль (потолок)',
    unit: 'лист (1.2×2.5 м)',
    priceKzt: { economy: 3800, standard: 4600, premium: 5800 },
    updatedAt: U,
  },

  // --- Чистовые материалы -------------------------------------------
  {
    id: 'p-floor',
    category: 'finish-material',
    name: 'Напольное покрытие',
    unit: 'м²',
    priceKzt: { economy: 6500, standard: 14000, premium: 34000 },
    updatedAt: U,
  },
  {
    id: 'p-wall',
    category: 'finish-material',
    name: 'Настенное покрытие (краска/обои/штукатурка)',
    unit: 'м²',
    priceKzt: { economy: 1800, standard: 4200, premium: 11000 },
    updatedAt: U,
  },
  {
    id: 'p-ceiling',
    category: 'finish-material',
    name: 'Потолочная система',
    unit: 'м²',
    priceKzt: { economy: 3500, standard: 6000, premium: 13000 },
    updatedAt: U,
  },
  {
    id: 'p-door',
    category: 'finish-material',
    name: 'Дверь межкомнатная (комплект)',
    unit: 'шт.',
    priceKzt: { economy: 45000, standard: 95000, premium: 260000 },
    updatedAt: U,
  },
  {
    id: 'p-plumb',
    category: 'finish-material',
    name: 'Сантехника (комплект санузла)',
    unit: 'комплект',
    priceKzt: { economy: 180000, standard: 420000, premium: 1300000 },
    updatedAt: U,
  },
  {
    id: 'p-light',
    category: 'finish-material',
    name: 'Светильник / точка освещения',
    unit: 'точка',
    priceKzt: { economy: 6000, standard: 16000, premium: 48000 },
    updatedAt: U,
  },

  // --- Работы -------------------------------------------------------
  {
    id: 'w-rough',
    category: 'work-rough',
    name: 'Черновые работы «под ключ»',
    unit: 'м² площади',
    priceKzt: { economy: 22000, standard: 32000, premium: 48000 },
    updatedAt: U,
  },
  {
    id: 'w-finish',
    category: 'work-finish',
    name: 'Чистовые работы «под ключ»',
    unit: 'м² площади',
    priceKzt: { economy: 20000, standard: 35000, premium: 70000 },
    updatedAt: U,
  },

  // --- Инженерные системы -----------------------------------------
  {
    id: 'e-systems',
    category: 'engineering',
    name: 'Инженерные системы (электрощит, разводка, слаботочка)',
    unit: 'м² площади',
    priceKzt: { economy: 9000, standard: 15000, premium: 28000 },
    updatedAt: U,
  },
];

export const PRICES_KZ_UPDATED_AT = U;

/** Резерв на непредвиденные расходы (PRD §7.5). */
export const CONTINGENCY_RATE: Record<'min' | 'max', number> = {
  min: 0.1,
  max: 0.15,
};
