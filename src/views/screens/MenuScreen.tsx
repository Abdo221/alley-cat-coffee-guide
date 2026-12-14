import { useMenuScreen, type MenuScreenModel } from '../../hooks/useMenuScreen';
import { DrinkCard } from '../components/DrinkCard';
import { Loaded } from '../components/Loaded';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import layout from './layout.module.css';
import styles from './MenuScreen.module.css';

export function MenuScreen() {
  const screen = useMenuScreen();
  return <Loaded state={screen}>{(model) => <MenuView model={model} />}</Loaded>;
}

/** Every drink at once, grouped like the first question of the guide. */
function MenuView({ model }: { model: MenuScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <ScreenTitle title={model.title} helper={model.helper} />
      {model.sections.map((section) => (
        <section key={section.id} className={styles.section} aria-labelledby={`menu-${section.id}`}>
          <h2 id={`menu-${section.id}`} className={styles.title}>
            {section.title}
          </h2>
          <div className={layout.list}>
            {section.drinks.map((drink) => (
              <DrinkCard key={drink.id} drink={drink} />
            ))}
          </div>
        </section>
      ))}
    </ScreenFrame>
  );
}
