import type { DrinkListScreenModel } from '../../hooks/useGuideScreen';
import { DrinkCard } from '../components/DrinkCard';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import { TipBox } from '../components/TipBox';
import layout from './layout.module.css';

export function DrinkListView({ model }: { model: DrinkListScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <ScreenTitle title={model.title} helper={model.helper} />
      <div className={layout.list}>
        {model.drinks.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} />
        ))}
      </div>
      {model.tip && <TipBox tip={model.tip} />}
    </ScreenFrame>
  );
}
