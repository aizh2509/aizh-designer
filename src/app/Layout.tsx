import { NavLink, Outlet } from 'react-router-dom';

import { useTheme } from '@/lib/useTheme';
import './layout.css';

const NAV = [
  { to: '/', label: 'Главная', end: true },
  { to: '/about', label: 'Об Aizh' },
  { to: '/ui-kit', label: 'UI-kit' },
  { to: '/admin', label: 'Админка' },
];

export function Layout() {
  const { theme, toggle } = useTheme();

  return (
    <div className="site">
      <header className="site-header">
        <div className="site-header__inner u-container">
          <NavLink to="/" className="brand" aria-label="Aizh_дизайнер, на главную">
            <span className="brand__mark">Aizh</span>
            <span className="brand__suffix">_дизайнер</span>
          </NavLink>

          <nav className="site-nav">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/survey"
              className="site-nav__link site-nav__link--primary ds-btn ds-btn--secondary"
            >
              Начать опрос
            </NavLink>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggle}
              aria-label={
                theme === 'dark'
                  ? 'Переключить на светлую тему'
                  : 'Переключить на тёмную тему'
              }
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </nav>
        </div>
      </header>

      <main className="site__main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner u-container">
          <div className="site-footer__col">
            <span className="brand">
              <span className="brand__mark">Aizh</span>
              <span className="brand__suffix">_дизайнер</span>
            </span>
            <p className="site-footer__disclaimer">
              Сервис формирует рекомендации автоматически. Это не
              профессиональный дизайн-проект, не проект перепланировки и не
              смета в юридическом смысле (PRD §11). Цены — ориентировочные, по
              Республике Казахстан, с датой актуализации в отчёте.
            </p>
          </div>
          <div className="site-footer__col">
            <span>Этап 0 — каркас и дизайн-система</span>
            <span>© {new Date().getFullYear()} Aizh</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
