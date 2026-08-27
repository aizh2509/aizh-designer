import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="plain-page u-container u-narrow">
      <p className="u-eyebrow plain-page__eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <p className="u-lead plain-page__lead">
        Возможно, раздел ещё не реализован на текущем этапе проекта.
      </p>
      <Link to="/" className="ds-btn">
        На главную
      </Link>
    </section>
  );
}
