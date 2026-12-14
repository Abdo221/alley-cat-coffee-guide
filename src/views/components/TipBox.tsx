import type { TipModel } from '../../hooks/useGuideScreen';
import { Icon } from './Icon';
import styles from './TipBox.module.css';

/** A nudge for the guest who is not sure yet. */
export function TipBox({ tip }: { tip: TipModel }) {
  return (
    <p className={styles.tip}>
      <Icon name="bulb" size={20} className={styles.icon} />
      <span>
        <strong className={styles.lead}>{tip.lead}</strong> {tip.text}
      </span>
    </p>
  );
}
