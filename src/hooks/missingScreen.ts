import { hashOf } from '../services/navigation';
import type { Texts } from '../services/textService';
import { frameFor, type FrameModel } from './screenFrame';
import type { SessionState } from './useSession';

/** Shown when an address leads nowhere, for example a drink that left the menu. */
export interface MissingScreenModel {
  kind: 'missing';
  frame: FrameModel;
  message: string;
  start: { label: string; href: string };
}

export function missingScreen(session: SessionState, texts: Texts): MissingScreenModel {
  return {
    kind: 'missing',
    frame: frameFor({ screen: 'welcome' }, session, texts),
    message: texts.ui.text('missing.message'),
    start: { label: texts.ui.text('missing.start'), href: hashOf({ screen: 'welcome' }) },
  };
}
