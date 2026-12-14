import type { QuestionScreenModel } from '../../hooks/useGuideScreen';
import { Note } from '../components/Note';
import { OptionCard } from '../components/OptionCard';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import { TipBox } from '../components/TipBox';
import layout from './layout.module.css';

export function QuestionView({ model }: { model: QuestionScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <ScreenTitle title={model.question} helper={model.helper} />
      <div className={model.layout === 'grid' ? layout.grid : layout.list}>
        {model.choices.map((choice) => (
          <OptionCard key={choice.id} choice={choice} layout={model.layout} />
        ))}
      </div>
      {model.tip && <TipBox tip={model.tip} />}
      {model.note && <Note>{model.note}</Note>}
    </ScreenFrame>
  );
}
