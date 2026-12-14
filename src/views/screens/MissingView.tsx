import type { MissingScreenModel } from '../../hooks/missingScreen';
import { ButtonLink } from '../components/ButtonLink';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';

/** An address that leads nowhere: say so, and offer the way back to the start. */
export function MissingView({ model }: { model: MissingScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <ScreenTitle title={model.message} />
      <ButtonLink href={model.start.href}>{model.start.label}</ButtonLink>
    </ScreenFrame>
  );
}
