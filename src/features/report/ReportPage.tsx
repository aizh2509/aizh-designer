import { Link } from 'react-router-dom';

import { Badge, Callout } from '@/design-system';
import { NORMS_UPDATED_AT } from '@/data/consumptionNorms';
import { PRICES_KZ_UPDATED_AT } from '@/data/prices.kz';

const BLOCKS = [
  {
    title: 'Планировка',
    priority: 'P0',
    text: 'Варианты зонирования + ближайший шаблон чертежа из библиотеки (PRD §7.2, §7.6).',
  },
  {
    title: 'Дизайн-стиль',
    priority: 'P0',
    text: 'Концепция стиля: палитра, отделка, мебель; 2–3 варианта, если стиль не выбран (PRD §7.3).',
  },
  {
    title: 'Материалы',
    priority: 'P0',
    text: 'Таблица черновых и чистовых: материал / тип / количество / единица (PRD §7.4).',
  },
  {
    title: 'Бюджет',
    priority: 'P0',
    text: 'Тенге, разбивка по работам/материалам/инженерии + резерв 10–15%, вилка эконом/средний/премиум (PRD §7.5).',
  },
  {
    title: 'Визуализация',
    priority: 'P0 → P1',
    text: 'Этап 1 — подбор из библиотеки шаблонов; Этап 2 — AI-генерация под полный набор ответов (PRD §7.6).',
  },
];

export function ReportPage() {
  return (
    <section className="plain-page u-container">
      <p className="u-eyebrow plain-page__eyebrow">Отчёт · макет</p>
      <h1>Структура отчёта</h1>
      <p className="u-lead plain-page__lead">
        Раздел результатов — визуально выделенный «отчёт», пригодный для PDF и
        демонстрации клиенту (PRD §10). Ниже — состав блоков; наполнение данными
        появится с движком рекомендаций.
      </p>

      <div className="stub-grid">
        {BLOCKS.map((b) => (
          <article className="stub-grid__item" key={b.title}>
            <Badge tone="neutral">{b.priority}</Badge>
            <h3 style={{ marginTop: 'var(--sp-3)' }}>{b.title}</h3>
            <p>{b.text}</p>
          </article>
        ))}
      </div>

      <div style={{ marginTop: 'var(--sp-7)' }}>
        <Callout icon="🗓">
          Справочник цен актуализирован {PRICES_KZ_UPDATED_AT}, нормы расхода —{' '}
          {NORMS_UPDATED_AT}. Дата актуализации выводится в отчёте (PRD §11, §15).
        </Callout>
      </div>

      <div style={{ marginTop: 'var(--sp-6)' }}>
        <Callout tone="warning" icon="⚠">
          Юридический дисклеймер обязателен на странице результатов:
          рекомендации сформированы автоматически и не являются профессиональным
          проектом или сметой (PRD §11).
        </Callout>
      </div>

      <div style={{ marginTop: 'var(--sp-7)', display: 'flex', gap: 'var(--sp-4)', flexWrap: 'wrap' }}>
        <Link to="/survey" className="ds-btn ds-btn--secondary">
          ← К опросу
        </Link>
        <Link to="/about" className="ds-btn">
          Отправить отчёт дизайнеру
        </Link>
      </div>
    </section>
  );
}
