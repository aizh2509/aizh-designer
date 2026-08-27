import { useState } from 'react';

import {
  Badge,
  Button,
  Callout,
  ChoiceGroup,
  ProgressBar,
  Slider,
  Stepper,
  StyleCard,
  TextField,
} from '@/design-system';
import { DESIGN_STYLES } from '@/data/styles';
import './uikit.css';

const COLOR_TOKENS: { token: string; note: string }[] = [
  { token: '--c-ink-900', note: 'Основной текст' },
  { token: '--c-ink-500', note: 'Второстепенный текст' },
  { token: '--c-paper-050', note: 'Фон' },
  { token: '--c-paper-100', note: 'Утопленный фон' },
  { token: '--c-paper-300', note: 'Границы' },
  { token: '--c-clay-500', note: 'Акцент' },
  { token: '--c-clay-600', note: 'Акцент · hover' },
  { token: '--c-sage-500', note: 'Вторичный акцент' },
  { token: '--c-success', note: 'Успех' },
  { token: '--c-warning', note: 'Предупреждение' },
  { token: '--c-danger', note: 'Ошибка' },
];

const TYPE_SCALE: { token: string; tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p'; sample: string }[] = [
  { token: 'fs-h1', tag: 'h1', sample: 'Дисплейный заголовок' },
  { token: 'fs-h2', tag: 'h2', sample: 'Заголовок секции' },
  { token: 'fs-h3', tag: 'h3', sample: 'Подзаголовок' },
  { token: 'fs-h4', tag: 'h4', sample: 'Заголовок карточки' },
  { token: 'fs-body', tag: 'p', sample: 'Основной текст интерфейса и параграфов' },
];

const SPACE_TOKENS = ['--sp-1', '--sp-2', '--sp-3', '--sp-4', '--sp-5', '--sp-6', '--sp-7'];
const RADIUS_TOKENS = ['--r-xs', '--r-sm', '--r-md', '--r-lg', '--r-pill'];

export function UiKitPage() {
  const [area, setArea] = useState(62);
  const [people, setPeople] = useState(3);
  const [single, setSingle] = useState('apartment-2');
  const [multi, setMulti] = useState<string[]>(['18-35']);
  const [styles, setStyles] = useState<string[]>(['scandi']);

  return (
    <div className="uikit u-container">
      <header className="uikit__header">
        <Badge tone="neutral">Дизайн-система · Этап 0</Badge>
        <h1>UI-kit Aizh_дизайнер</h1>
        <p className="u-lead">
          Единый источник правды для типографики, цвета, отступов и компонентов
          форм до начала вёрстки (PRD §10). Переключите тему в шапке — все токены
          пересчитываются.
        </p>
      </header>

      {/* ЦВЕТ */}
      <section className="uikit-section">
        <h2>Цвет</h2>
        <p className="uikit-section__note">
          Палитра «бумага и чернила» с тёплым глиняным акцентом. Семантические
          роли (--bg, --text, --accent…) переопределяются в тёмной теме.
        </p>
        <div className="swatch-grid">
          {COLOR_TOKENS.map(({ token, note }) => (
            <div className="swatch" key={token}>
              <div
                className="swatch__chip"
                style={{ background: `var(${token})` }}
              />
              <div className="swatch__meta">
                <b>{token}</b>
                <span>{note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ТИПОГРАФИКА */}
      <section className="uikit-section">
        <h2>Типографика</h2>
        <p className="uikit-section__note">
          Заголовки — Playfair Display (с системным serif-фолбэком), текст —
          Inter. Модульная шкала 1.25.
        </p>
        {TYPE_SCALE.map(({ token, tag: Tag, sample }) => (
          <div className="type-row" key={token}>
            <span className="type-row__token">{token}</span>
            <Tag style={{ margin: 0 }}>{sample}</Tag>
          </div>
        ))}
      </section>

      {/* ОТСТУПЫ И РАДИУСЫ */}
      <section className="uikit-section">
        <h2>Отступы и радиусы</h2>
        <div className="uikit-stack">
          {SPACE_TOKENS.map((t) => (
            <div className="space-row" key={t}>
              <span style={{ width: '6ch' }}>{t}</span>
              <span
                className="space-row__bar"
                style={{ width: `var(${t})` }}
              />
            </div>
          ))}
        </div>
        <div className="radius-row" style={{ marginTop: 'var(--sp-6)' }}>
          {RADIUS_TOKENS.map((t) => (
            <div
              className="radius-box"
              key={t}
              style={{ borderRadius: `var(${t})` }}
            >
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* КНОПКИ */}
      <section className="uikit-section">
        <h2>Кнопки</h2>
        <div className="uikit-row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="uikit-row" style={{ marginTop: 'var(--sp-4)' }}>
          <Button size="lg">Large primary</Button>
          <Button size="lg" variant="secondary">
            Large secondary
          </Button>
        </div>
      </section>

      {/* ЗНАЧКИ */}
      <section className="uikit-section">
        <h2>Значки</h2>
        <div className="uikit-row">
          <Badge>Акцент</Badge>
          <Badge tone="neutral">Нейтральный</Badge>
          <Badge tone="sage">Sage</Badge>
        </div>
      </section>

      {/* ПОЛЯ ВВОДА */}
      <section className="uikit-section">
        <h2>Поля ввода</h2>
        <div className="uikit-stack">
          <TextField
            label="Текстовое поле"
            placeholder="Плейсхолдер"
            hint="Вспомогательный текст под полем"
          />
          <TextField
            label="С суффиксом"
            type="number"
            defaultValue={12}
            suffix="шт."
          />
          <TextField
            label="Состояние ошибки"
            defaultValue="Некорректное значение"
            error="Проверьте это поле"
          />
        </div>
      </section>

      {/* СЛАЙДЕР / СТЕППЕР */}
      <section className="uikit-section">
        <h2>Слайдер и счётчик</h2>
        <div className="uikit-stack">
          <Slider
            label="Площадь помещения"
            value={area}
            min={15}
            max={500}
            unit="м²"
            onChange={setArea}
          />
          <Stepper
            label="Количество проживающих"
            value={people}
            min={1}
            max={10}
            unit="чел."
            onChange={setPeople}
          />
        </div>
      </section>

      {/* ВЫБОР */}
      <section className="uikit-section">
        <h2>Выбор (radio / checkbox карточки)</h2>
        <p className="uikit-section__note">Одиночный выбор</p>
        <ChoiceGroup
          name="demo-single"
          value={single}
          onChange={(v) => setSingle(v as string)}
          options={[
            { value: 'apartment-studio', label: 'Студия' },
            { value: 'apartment-2', label: '2-комнатная', caption: 'Популярный вариант' },
            { value: 'house', label: 'Частный дом' },
          ]}
        />
        <p className="uikit-section__note" style={{ marginTop: 'var(--sp-6)' }}>
          Множественный выбор
        </p>
        <ChoiceGroup
          name="demo-multi"
          multiple
          value={multi}
          onChange={(v) => setMulti(v as string[])}
          options={[
            { value: '0-6', label: '0–6 лет' },
            { value: '7-12', label: '7–12 лет' },
            { value: '18-35', label: '18–35 лет' },
            { value: '60+', label: '60+ лет' },
          ]}
        />
      </section>

      {/* КАРТОЧКИ СТИЛЕЙ */}
      <section className="uikit-section">
        <h2>Карточки стилей</h2>
        <p className="uikit-section__note">
          До 2 стилей (PRD §8, вопрос 3). Здесь без лимита — для показа состояний.
        </p>
        <div className="ds-style-grid">
          {DESIGN_STYLES.slice(0, 4).map((s) => (
            <StyleCard
              key={s.id}
              style={s}
              checked={styles.includes(s.id)}
              onToggle={(id) =>
                setStyles((prev) =>
                  prev.includes(id)
                    ? prev.filter((x) => x !== id)
                    : [...prev, id],
                )
              }
            />
          ))}
        </div>
      </section>

      {/* ПРОГРЕСС */}
      <section className="uikit-section">
        <h2>Прогресс-бар</h2>
        <div className="uikit-stack">
          <ProgressBar current={3} total={9} />
          <ProgressBar current={7} total={9} label="Почти готово" />
        </div>
      </section>

      {/* CALLOUT */}
      <section className="uikit-section">
        <h2>Callout / дисклеймер</h2>
        <div className="uikit-stack">
          <Callout>Информационный блок с пояснением или подсказкой.</Callout>
          <Callout tone="warning" icon="⚠">
            Предупреждение: рекомендации формируются автоматически и не являются
            профессиональной сметой (PRD §11).
          </Callout>
        </div>
      </section>
    </div>
  );
}
