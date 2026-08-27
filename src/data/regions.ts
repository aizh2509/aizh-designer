/* ============================================================================
   Регионы РК для расчёта бюджета (PRD §7.5, §8 вопрос 9). ДЕМО-данные.
   priceFactor — условный коэффициент к базовым ценам справочника.
   ========================================================================== */

import type { Region } from '@/types';

export const REGIONS: Region[] = [
  { id: 'almaty', city: 'Алматы', priceFactor: 1.12 },
  { id: 'astana', city: 'Астана', priceFactor: 1.1 },
  { id: 'shymkent', city: 'Шымкент', priceFactor: 0.98 },
  { id: 'karaganda', city: 'Караганда', priceFactor: 0.95 },
  { id: 'aktobe', city: 'Актобе', priceFactor: 0.97 },
  { id: 'atyrau', city: 'Атырау', priceFactor: 1.06 },
  { id: 'aktau', city: 'Актау', priceFactor: 1.05 },
  { id: 'pavlodar', city: 'Павлодар', priceFactor: 0.94 },
  { id: 'oskemen', city: 'Усть-Каменогорск', priceFactor: 0.95 },
  { id: 'kostanay', city: 'Костанай', priceFactor: 0.93 },
  { id: 'kyzylorda', city: 'Кызылорда', priceFactor: 0.96 },
  { id: 'taraz', city: 'Тараз', priceFactor: 0.95 },
  { id: 'semey', city: 'Семей', priceFactor: 0.93 },
  { id: 'oral', city: 'Уральск', priceFactor: 0.96 },
  { id: 'turkestan', city: 'Туркестан', priceFactor: 0.97 },
  { id: 'other', city: 'Другой город РК', priceFactor: 1.0 },
];

export const REGION_BY_ID = Object.fromEntries(
  REGIONS.map((r) => [r.id, r]),
) as Record<string, Region>;
