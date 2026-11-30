import { HERO_CONTENT } from '../../data/navigation';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.variant}>{HERO_CONTENT.variantLabel}</span>
    </footer>
  );
}
