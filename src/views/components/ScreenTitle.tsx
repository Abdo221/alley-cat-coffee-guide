import { useEffect, useRef } from 'react';
import styles from './ScreenTitle.module.css';

interface ScreenTitleProps {
  title: string;
  eyebrow?: string;
  helper?: string | null;
  size?: 'normal' | 'large';
}

/** The screen's heading. It takes focus when the screen opens, so screen readers announce the new screen. */
export function ScreenTitle({ title, eyebrow, helper, size = 'normal' }: ScreenTitleProps) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className={styles.block}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 ref={heading} tabIndex={-1} className={size === 'large' ? styles.large : styles.title}>
        {title}
      </h1>
      {helper && <p className={styles.helper}>{helper}</p>}
    </div>
  );
}
