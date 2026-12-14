import type { ReactNode } from 'react';
import styles from './ButtonLink.module.css';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  /** Shown after the label, more quietly, for example a price. */
  extra?: string;
  variant?: 'primary' | 'secondary';
}

/** A link that looks like a button: moving to the next screen is navigation, so it stays a link. */
export function ButtonLink({ href, children, extra, variant = 'primary' }: ButtonLinkProps) {
  return (
    <a className={styles[variant]} href={href}>
      {children}
      {extra && (
        <span className={styles.extra}>
          <span aria-hidden="true">·</span>
          {extra}
        </span>
      )}
    </a>
  );
}
