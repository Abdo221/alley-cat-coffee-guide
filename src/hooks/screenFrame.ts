import type { OptionId } from '../model/guide';
import type { Route } from '../model/route';
import { answerTrail, hashOf, parentOf } from '../services/navigation';
import type { Texts } from '../services/textService';
import type { SessionState } from './useSession';

/** The parts every screen shares: the way back, the café's name, the table and the answers so far. */
export interface FrameModel {
  /** Shown in the browser tab, in the guest's language. */
  pageTitle: string;
  cafeName: string;
  back: { href: string; label: string } | null;
  tableLabel: string | null;
  trail: TrailChip[];
  trailLabel: string;
}

/** One answer so far. Tapping it returns to the question where it was given. */
export interface TrailChip {
  label: string;
  href: string;
}

export function frameFor(
  route: Route,
  session: SessionState,
  texts: Texts,
  answers: OptionId[] = [],
): FrameModel {
  const parent = parentOf(route);
  return {
    pageTitle: texts.ui.text('frame.pageTitle', { cafe: session.cafeName }),
    cafeName: session.cafeName,
    back: parent === null ? null : { href: hashOf(parent), label: texts.ui.text('frame.back') },
    tableLabel: session.table === null ? null : texts.ui.text('frame.table', { table: session.table }),
    trail: answerTrail(answers).map(({ answer, changeAt }) => ({
      label: texts.menu.option(answer).label,
      href: hashOf(changeAt),
    })),
    trailLabel: texts.ui.text('frame.trail'),
  };
}
