import { useNavigate } from 'react-router-dom';
import {
  ACCENT_DOT_CARDS,
  HERO_CONTENT,
  STEP_CARDS,
} from '../data/navigation';
import { Button } from '../components/ui/Button';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import styles from './StartPage.module.css';

export function StartPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.leftColumn}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>

          <div className={styles.featureCard}>
            <span className={styles.cardNumber}>{HERO_CONTENT.cardNumber}</span>
            <span className={styles.cardTagline}>
              {HERO_CONTENT.cardTagline}
            </span>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <h1 id="hero-heading" className={styles.heading}>
            {HERO_CONTENT.titleLines[0]}
            <br />
            {HERO_CONTENT.titleLines[1]}
          </h1>

          <p className={styles.description}>{HERO_CONTENT.description}</p>

          <div className={styles.actionsRow}>
            <Button
              variant="amber"
              className={styles.heroButton}
              onClick={() => navigate('/solutions')}
            >
              {HERO_CONTENT.ctaLabel}
            </Button>

            <div className={styles.dotCards}>
              {ACCENT_DOT_CARDS.map((item) => (
                <SurfaceCard
                  key={item.id}
                  interactive
                  className={styles.dotCard}
                  aria-label={item.label}
                >
                  <span
                    className={`${styles.dot} ${
                      item.tone === 'amber' ? styles.dotAmber : styles.dotTeal
                    }`}
                  />
                </SurfaceCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.stepsGrid} aria-label="Ключевые этапы">
        {STEP_CARDS.map((step) => (
          <SurfaceCard key={step.number} interactive className={styles.stepCard}>
            <span className={styles.stepNumber}>{step.number}</span>
            <span className={styles.stepTitle}>{step.title}</span>
          </SurfaceCard>
        ))}
      </section>
    </div>
  );
}
