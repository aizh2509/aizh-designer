/* ============================================================================
   Общие типы предметной области Aizh_дизайнер (PRD §7–§9)
   ========================================================================== */

/** Стиль дизайна из библиотеки (PRD §9). */
export interface DesignStyle {
  id: StyleId;
  name: string;
  tagline: string;
  description: string;
  palette: string[];
  /** Типовые чистовые материалы для этого стиля (используется модулем §7.4). */
  finishMaterials: string[];
  /** Ключевые слова для алгоритмического подбора (§7.3). */
  keywords: string[];
}

export type StyleId =
  | 'classic'
  | 'minimalism'
  | 'contemporary'
  | 'scandi'
  | 'loft'
  | 'neoclassic'
  | 'japandi'
  | 'hitech';

/** Тип помещения (PRD §8, вопрос 2). */
export type PropertyType =
  | 'apartment-studio'
  | 'apartment-1'
  | 'apartment-2'
  | 'apartment-3'
  | 'apartment-4plus'
  | 'house'
  | 'commercial';

/** Возрастная группа проживающего (PRD §8, вопрос 5). */
export type AgeBand = '0-6' | '7-12' | '13-17' | '18-35' | '36-60' | '60+';

export type PetKind = 'cat' | 'dog' | 'other';

export type BudgetTier = 'economy' | 'standard' | 'premium';

/** Регион РК для расчёта бюджета (PRD §8, вопрос 9). */
export interface Region {
  id: string;
  city: string;
  /** Коэффициент к базовым ценам справочника. */
  priceFactor: number;
}

/** Ответы опроса предпочтений (PRD §8). */
export interface SurveyAnswers {
  areaSqm?: number;
  areaByRooms?: Record<string, number>;
  propertyType?: PropertyType;
  preferredStyles: StyleId[];
  residentsCount?: number;
  residentAges: AgeBand[];
  windowsCount?: number;
  hasPets: boolean;
  petKinds: PetKind[];
  budgetExpectation?: number;
  regionId?: string;
}

/** Строка справочника норм расхода (PRD §7.4). */
export interface ConsumptionNorm {
  id: string;
  group: 'rough' | 'finish';
  material: string;
  recommendedType: string;
  unit: string;
  /** Расход на единицу базы (например, на 1 м² пола / стен). */
  perUnit: number;
  base: 'floor-area' | 'wall-area' | 'perimeter' | 'room' | 'sqm';
  note?: string;
}

/** Строка справочника цен по РК (PRD §7.5). */
export interface PriceEntry {
  id: string;
  category: 'rough-material' | 'finish-material' | 'work-rough' | 'work-finish' | 'engineering';
  name: string;
  unit: string;
  /** Базовая цена в тенге до регионального коэффициента. */
  priceKzt: Record<BudgetTier, number>;
  /** Дата актуализации — выводится в отчёте (PRD §11, §15). */
  updatedAt: string;
}

/** Шаблон планировки/визуализации из библиотеки (PRD §7.6, Этап 1). */
export interface LayoutTemplate {
  id: string;
  title: string;
  propertyTypes: PropertyType[];
  areaRange: [number, number];
  styleIds: StyleId[];
  rooms: number;
  /** Путь к чертежу-заглушке. */
  planImage: string;
  /** Путь к визуализации-заглушке. */
  renderImage: string;
  approximate: true;
}

/** Заявка на консультацию (PRD §7.9). */
export interface ConsultationRequest {
  name: string;
  contact: string;
  message?: string;
  reportId?: string;
  createdAt: string;
}
