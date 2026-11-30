import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import polyhedronImg from '../assets/forma-polyhedron.webp';
import {
  ACCENT_DOT_CARDS,
  HERO_CONTENT,
  STEP_CARDS,
  type AccentTone,
} from '../data/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '../components/ui/Button';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import styles from './StartPage.module.css';

function AccentIcon({ tone }: { tone: AccentTone }) {
  if (tone === 'amber') {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 12L20 7.5M12 12V21M12 12L4 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StartPage() {
  const navigate = useNavigate();
  const [activeTone, setActiveTone] = useState<AccentTone>('teal');

  useDocumentTitle('FORMA — Идеи и возможности');

  const activeCard =
    ACCENT_DOT_CARDS.find((item) => item.tone === activeTone) ??
    ACCENT_DOT_CARDS[1];

  return (
    <div className={styles.wrapper}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.leftColumn}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>

          <div
            className={`${styles.featureCard} ${
              activeTone === 'amber' ? styles.featureCardAmber : ''
            }`.trim()}
          >
            <span className={styles.cardNumber}>{activeCard.cardNumber}</span>

            <div className={styles.visualWrap}>
              <img
                src={polyhedronImg}
                alt="Объёмная геометрическая фигура FORMA"
                width={184}
                height={184}
                className={styles.visualImage}
                decoding="async"
                fetchPriority="high"
              />
            </div>

            <span className={styles.cardTagline}>{activeCard.cardTagline}</span>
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
              {ACCENT_DOT_CARDS.map((item) => {
                const isSelected = item.tone === activeTone;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.label}
                    aria-pressed={isSelected}
                    onClick={() => setActiveTone(item.tone)}
                    className={`${styles.dotButton} ${
                      isSelected ? styles.dotButtonActive : ''
                    }`.trim()}
                  >
                    <SurfaceCard interactive className={styles.dotCard}>
                      <span
                        className={`${styles.dot} ${
                          item.tone === 'amber'
                            ? styles.dotAmber
                            : styles.dotTeal
                        }`}
                      >
                        <AccentIcon tone={item.tone} />
                      </span>
                    </SurfaceCard>
                  </button>
                );
              })}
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
