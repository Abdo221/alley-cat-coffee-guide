import type { ChoiceModel } from '../../hooks/useGuideScreen';
import { Icon } from './Icon';
import styles from './OptionCard.module.css';

/** One answer to a question: what it is, and what choosing it leaves. */
export function OptionCard({ choice, layout }: { choice: ChoiceModel; layout: 'list' | 'grid' }) {
  const isTile = layout === 'grid';
  return (
    <a className={isTile ? styles.tile : styles.card} href={choice.href} data-tone={choice.tone ?? undefined}>
      <span className={styles.swatch} aria-hidden="true">
        <Icon name={choice.icon} size={isTile ? 80 : 28} />
      </span>
      <span className={styles.text}>
        {choice.badge && <span className={styles.badge}>{choice.badge}</span>}
        <span className={styles.label}>{choice.label}</span>
        <span className={styles.description}>{choice.description}</span>
        <span className={styles.summary}>
          {choice.drinkCount}
          {choice.prices && (
            <>
              {' · '}
              <span className={styles.prices}>{choice.prices}</span>
            </>
          )}
        </span>
      </span>
      {!isTile && <Icon name="forward" className={styles.chevron} />}
    </a>
  );
}
