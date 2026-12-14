import type { FrameModel } from '../../hooks/screenFrame';
import { Icon } from './Icon';
import styles from './TopBar.module.css';

export function TopBar({ frame }: { frame: FrameModel }) {
  return (
    <header className={styles.bar}>
      {frame.back && (
        <a className={styles.back} href={frame.back.href} aria-label={frame.back.label}>
          <Icon name="back" size={20} />
        </a>
      )}
      <span className={styles.wordmark}>{frame.cafeName}</span>
      {frame.tableLabel && <span className={styles.table}>{frame.tableLabel}</span>}
    </header>
  );
}
