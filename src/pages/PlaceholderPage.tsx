import { useNavigate } from 'react-router-dom';
import type { NavSection } from '../data/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '../components/ui/Button';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import styles from './PlaceholderPage.module.css';

interface PlaceholderPageProps {
  section: NavSection;
}

export function PlaceholderPage({ section }: PlaceholderPageProps) {
  const navigate = useNavigate();

  useDocumentTitle(`FORMA — ${section.label}`);

  return (
    <section className={styles.wrapper} aria-labelledby="section-title">
      <SurfaceCard className={styles.card}>
        <div className={styles.badge}>
          <span className={styles.index}>{section.index}</span>
          <span className={styles.kicker}>РАЗДЕЛ НАВИГАЦИИ</span>
        </div>

        <h1 id="section-title" className={styles.title}>
          {section.label}
        </h1>

        <p className={styles.description}>{section.description}</p>

        <div className={styles.actions}>
          <Button variant="amber" onClick={() => navigate('/')}>
            Вернуться на Старт
          </Button>
        </div>
      </SurfaceCard>
    </section>
  );
}
