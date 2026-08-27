import { Badge } from '@/design-system';
import { DESIGN_STYLES } from '@/data/styles';
import { PRICES_KZ } from '@/data/prices.kz';
import { CONSUMPTION_NORMS } from '@/data/consumptionNorms';

const SECTIONS = [
  {
    title: 'Справочник цен по РК',
    priority: 'P0',
    count: `${PRICES_KZ.length} позиций`,
    text: 'Редактирование цен эконом/средний/премиум, дата актуализации, региональные коэффициенты (PRD §7.5, §7.8).',
  },
  {
    title: 'Нормы расхода материалов',
    priority: 'P0',
    count: `${CONSUMPTION_NORMS.length} позиций`,
    text: 'Управляемая база норм для расчёта черновых и чистовых материалов без изменения кода (PRD §7.4).',
  },
  {
    title: 'Библиотека стилей',
    priority: 'P0',
    count: `${DESIGN_STYLES.length} стилей`,
    text: 'Название, описание, палитра, референсы, типовые материалы (PRD §7.8, §9).',
  },
  {
    title: 'Библиотека шаблонов планировок',
    priority: 'P0',
    count: 'демо: 0',
    text: 'Чертежи и визуализации, сгруппированные по площади / типу / стилю (PRD §7.6).',
  },
  {
    title: 'Заявки на консультацию',
    priority: 'P0',
    count: 'демо: 0',
    text: 'Просмотр входящих заявок из отчёта и с сайта (PRD §7.8, §7.9).',
  },
  {
    title: 'Аналитика по опросу',
    priority: 'P2',
    count: '—',
    text: 'Конверсия на шагах, популярные стили, отчётность (PRD §7.8, §13).',
  },
];

export function AdminPage() {
  return (
    <section className="plain-page u-container">
      <p className="u-eyebrow plain-page__eyebrow">Административная панель</p>
      <h1>Разделы админки</h1>
      <p className="u-lead plain-page__lead">
        Базовая админка входит в MVP (PRD §7.8). Ниже — карта разделов и текущее
        состояние демо-справочников. Авторизация и CRUD-интерфейсы — на Этапе 1.
      </p>

      <div className="stub-grid">
        {SECTIONS.map((s) => (
          <article className="stub-grid__item" key={s.title}>
            <div style={{ display: 'flex', gap: 'var(--sp-2)', alignItems: 'center' }}>
              <Badge tone={s.priority === 'P2' ? 'neutral' : 'accent'}>
                {s.priority}
              </Badge>
              <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-subtle)' }}>
                {s.count}
              </span>
            </div>
            <h3 style={{ marginTop: 'var(--sp-3)' }}>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
