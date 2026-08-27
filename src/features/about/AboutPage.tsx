import { useState, type FormEvent } from 'react';

import { Callout, TextField } from '@/design-system';

export function AboutPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Этап 0: без бэкенда. На Этапе 1 — отправка заявки в админку (PRD §7.9, §7.8).
    setSent(true);
  }

  return (
    <section className="plain-page u-container">
      <p className="u-eyebrow plain-page__eyebrow">Об Aizh</p>
      <h1>Студия дизайна Aizh</h1>
      <p className="u-lead plain-page__lead">
        Блок «Об Aizh» и портфолио (PRD §7.9). Сервис «Aizh_дизайнер» работает
        как предпроектная точка старта и канал заявок на реальные дизайнерские
        услуги студии.
      </p>

      <div className="stub-grid">
        {['Портфолио — проект 1', 'Портфолио — проект 2', 'Портфолио — проект 3'].map(
          (t) => (
            <article className="stub-grid__item" key={t}>
              <h3>{t}</h3>
              <p>Заглушка карточки портфолио. Изображения добавляются на Этапе 0/1.</p>
            </article>
          ),
        )}
      </div>

      <div
        className="ds-card ds-card--pad-lg"
        style={{ marginTop: 'var(--sp-8)', maxWidth: '640px' }}
      >
        <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 'var(--sp-2)' }}>
          Заявка на консультацию
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--sp-5)' }}>
          Форма доступна из отчёта и из общей навигации (PRD §7.9). Отправка на
          сервер подключается на Этапе 1.
        </p>

        {sent ? (
          <Callout icon="✓">
            Спасибо! Это демо-режим Этапа 0 — заявка никуда не отправлена.
          </Callout>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}
          >
            <TextField label="Имя" name="name" required placeholder="Как к вам обращаться" />
            <TextField
              label="Телефон или e-mail"
              name="contact"
              required
              placeholder="+7 ... / mail@example.kz"
            />
            <TextField
              label="Комментарий"
              name="message"
              placeholder="Коротко о задаче (необязательно)"
            />
            <button type="submit" className="ds-btn ds-btn--lg">
              Отправить заявку
            </button>
            <p style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-subtle)' }}>
              Нажимая «Отправить», вы соглашаетесь с обработкой персональных
              данных в соответствии с законодательством РК (PRD §11).
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
