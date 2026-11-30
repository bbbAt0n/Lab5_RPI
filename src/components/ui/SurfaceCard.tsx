import type { HTMLAttributes, ReactNode } from 'react';
import styles from './SurfaceCard.module.css';

interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function SurfaceCard({
  children,
  interactive = false,
  className = '',
  ...rest
}: SurfaceCardProps) {
  return (
    <div
      className={`${styles.card} ${interactive ? styles.interactive : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
