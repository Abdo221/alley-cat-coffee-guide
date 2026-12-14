import type { ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './Note.module.css';

/** A quiet remark, such as "Flavour notes are not ingredients." */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className={styles.note}>
      <Icon name="info" size={18} className={styles.icon} />
      <span>{children}</span>
    </p>
  );
}
