import type { TrailChip } from '../../hooks/screenFrame';
import styles from './Trail.module.css';

/** The guest's answers so far. Each one returns to the question where it was given. */
export function Trail({ label, chips }: { label: string; chips: TrailChip[] }) {
  return (
    <nav className={styles.trail} aria-label={label}>
      {chips.map((chip) => (
        <a key={chip.href} className={styles.chip} href={chip.href}>
          {chip.label}
        </a>
      ))}
    </nav>
  );
}
