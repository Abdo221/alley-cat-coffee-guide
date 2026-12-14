import type { ReactNode } from 'react';
import type { FrameModel } from '../../hooks/screenFrame';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './ScreenFrame.module.css';
import { TopBar } from './TopBar';
import { Trail } from './Trail';

/** The page around every screen: the top bar, the answers so far, then the screen itself. */
export function ScreenFrame({ frame, children }: { frame: FrameModel; children: ReactNode }) {
  useDocumentTitle(frame.pageTitle);
  return (
    <div className={styles.page}>
      <TopBar frame={frame} />
      {frame.trail.length > 0 && <Trail label={frame.trailLabel} chips={frame.trail} />}
      <main className={styles.main}>{children}</main>
    </div>
  );
}
