import { useDrinkScreen, type DrinkAddress, type DrinkScreenModel } from '../../hooks/useDrinkScreen';
import { ButtonLink } from '../components/ButtonLink';
import { FactList } from '../components/FactList';
import { Loaded } from '../components/Loaded';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import { TastingNotes } from '../components/TastingNotes';
import styles from './DrinkScreen.module.css';
import layout from './layout.module.css';
import { MissingView } from './MissingView';

export function DrinkScreen({ address }: { address: DrinkAddress }) {
  const screen = useDrinkScreen(address);
  return (
    <Loaded state={screen}>
      {(model) => (model.kind === 'drink' ? <DrinkView model={model} /> : <MissingView model={model} />)}
    </Loaded>
  );
}

/** Learn before deciding: what the drink is, what its words mean, and what is in it. */
function DrinkView({ model }: { model: DrinkScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <div className={styles.drink} data-tone={model.tone ?? undefined}>
        <section className={styles.hero}>
          <p className={styles.meta}>{model.meta}</p>
          <ScreenTitle title={model.name} helper={model.summary} />
          <div className={styles.tipRow}>
            {model.tip && <p className={styles.tip}>{model.tip}</p>}
            <span className={styles.price}>{model.price}</span>
          </div>
        </section>

        {model.tastingNotes.length > 0 && (
          <TastingNotes label={model.tastesLikeLabel} hint={model.tapAWordLabel} notes={model.tastingNotes} />
        )}

        <FactList label={model.goodToKnowLabel} facts={model.facts} />
      </div>

      <div className={layout.bottom}>
        <ButtonLink href={model.choose.href} extra={model.choose.price}>
          {model.choose.label}
        </ButtonLink>
      </div>
    </ScreenFrame>
  );
}
