import { Link } from 'react-router-dom';

import { Badge, Callout, StyleCard } from '@/design-system';
import { DESIGN_STYLES } from '@/data/styles';
import './landing.css';

const FLOW_STEPS = [
  {
    title: 'Короткий опрос',
    text: '9 шагов о вашей квартире: метраж, стиль, состав семьи, окна, питомцы, регион. 5–7 минут.',
  },
  {
    title: 'Обработка ответов',
    text: 'Сервис подбирает зонирование, стиль и считает объём материалов и бюджет по ценам РК.',
  },
  {
    title: 'Наглядный отчёт',
    text: 'Планировка, концепция стиля, таблица материалов и вилка бюджета — на одном экране.',
  },
  {
    title: 'Шаг к проекту',
    text: 'Сохраняете отчёт в PDF или отправляете дизайнеру Aizh на очную консультацию.',
  },
];

const DELIVERABLES = [
  {
    icon: '▦',
    title: 'Планировка',
    text: 'Варианты зонирования под площадь, тип помещения и состав семьи с учётом справочных минимальных площадей.',
  },
  {
    icon: '◑',
    title: 'Дизайн-стиль',
    text: 'Концепция: палитра, отделка, характерная мебель. С учётом детей и питомцев.',
  },
  {
    icon: '▤',
    title: 'Материалы',
    text: 'Черновые и чистовые — таблицей «материал / тип / количество / единица».',
  },
  {
    icon: '₸',
    title: 'Бюджет',
    text: 'В тенге, с разбивкой по работам и материалам и вилкой эконом / средний / премиум.',
  },
];

export function LandingPage() {
  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero u-container">
        <p className="u-eyebrow hero__eyebrow">
          Предпроектное планирование ремонта
        </p>
        <h1 className="hero__title">
          Ремонт начинается <em>с ясности</em>, а не со сметы
        </h1>
        <p className="u-lead hero__lead">
          «Aizh_дизайнер» помогает определиться с планировкой, стилем, объёмом
          материалов и ориентировочным бюджетом — ещё до первого разговора с
          дизайнером или прорабом.
        </p>
        <div className="hero__actions">
          <Link to="/survey" className="ds-btn ds-btn--lg">
            Начать опрос →
          </Link>
          <Link to="/ui-kit" className="ds-btn ds-btn--secondary ds-btn--lg">
            Посмотреть дизайн-систему
          </Link>
        </div>
        <p className="hero__meta">
          Бесплатно · 5–7 минут · Цены по Республике Казахстан
        </p>

        <div className="hero__frame" aria-hidden="true">
          <div className="hero__frame-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="hero__frame-canvas">
            <div className="hero__plan" />
            <div className="hero__swatches">
              {DESIGN_STYLES[3].palette.map((c, i) => (
                <span key={i} style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* КАК ЭТО РАБОТАЕТ */}
      <section className="u-container">
        <div className="section-head">
          <Badge tone="neutral">Флоу</Badge>
          <h2>Как это работает</h2>
          <p>
            Продуктовый флоу из PRD §6 — от опроса предпочтений до заявки на
            консультацию.
          </p>
        </div>
        <ol className="steps" role="list">
          {FLOW_STEPS.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ЧТО ВЫ ПОЛУЧИТЕ */}
      <section className="u-container">
        <div className="section-head">
          <Badge tone="neutral">Результат</Badge>
          <h2>Четыре ответа в одном отчёте</h2>
          <p>
            Те самые четыре вопроса, на которые сложно ответить в одиночку до
            встречи со специалистом (PRD §2).
          </p>
        </div>
        <div className="deliverables">
          {DELIVERABLES.map((d) => (
            <article className="deliverable" key={d.title}>
              <div className="deliverable__icon" aria-hidden="true">
                {d.icon}
              </div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* СТИЛИ */}
      <section className="style-strip">
        <div className="u-container">
          <div className="section-head">
            <Badge tone="sage">Библиотека стилей</Badge>
            <h2>Восемь направлений</h2>
            <p>
              Один-два стиля можно выбрать в опросе. Если не знаете — сервис
              предложит варианты по остальным ответам (PRD §9).
            </p>
          </div>
          <div className="ds-style-grid">
            {DESIGN_STYLES.map((style) => (
              <StyleCard
                key={style.id}
                style={style}
                checked={false}
                onToggle={() => {}}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ДИСКЛЕЙМЕР */}
      <section className="u-container u-narrow">
        <Callout tone="warning" icon="⚠">
          Рекомендации формируются автоматически и носят предпроектный,
          рекомендательный характер. Это не профессиональный дизайн-проект, не
          проект перепланировки и не смета в юридическом смысле. Инженерные
          системы сервис не проектирует (PRD §3.2, §11).
        </Callout>
      </section>

      {/* CTA */}
      <section className="cta-band u-container u-narrow">
        <h2>Готовы перейти от рекомендации к проекту?</h2>
        <p>
          Отправьте свой отчёт дизайнеру Aizh — обсудим планировку и стиль на
          очной консультации.
        </p>
        <Link to="/about" className="ds-btn ds-btn--lg">
          Оставить заявку на консультацию
        </Link>
      </section>
    </div>
  );
}
