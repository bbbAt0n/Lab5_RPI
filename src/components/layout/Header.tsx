import { NavLink, useNavigate } from 'react-router-dom';
import { NAV_SECTIONS } from '../../data/navigation';
import { Button } from '../ui/Button';
import styles from './Header.module.css';

export function Header() {
  const navigate = useNavigate();

  return (
    <header className={styles.wrapper}>
      <div className={styles.bar}>
        <NavLink to="/" className={styles.logo} aria-label="FORMA — на главную">
          FORMA
        </NavLink>

        <nav className={styles.nav} aria-label="Основная навигация">
          <ul className={styles.navList}>
            {NAV_SECTIONS.map((section) => (
              <li key={section.id}>
                <NavLink
                  to={section.path}
                  end={section.path === '/'}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                  }
                >
                  {section.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button variant="teal" onClick={() => navigate('/catalog')}>
          Подробнее
        </Button>
      </div>
    </header>
  );
}
