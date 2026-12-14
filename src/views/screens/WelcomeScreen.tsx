import { useWelcomeScreen, type EntryModel, type WelcomeScreenModel } from '../../hooks/useWelcomeScreen';
import { Icon } from '../components/Icon';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { Loaded } from '../components/Loaded';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import styles from './WelcomeScreen.module.css';

export function WelcomeScreen() {
  const screen = useWelcomeScreen();
  return <Loaded state={screen}>{(model) => <Welcome model={model} />}</Loaded>;
}

function Welcome({ model }: { model: WelcomeScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <LanguageSwitch label={model.languageLabel} />
      <ScreenTitle eyebrow={model.greeting} title={model.question} helper={model.helper} size="large" />
      <div className={styles.entries}>
        {model.entries.map((entry) => (
          <Entry key={entry.href} entry={entry} />
        ))}
      </div>
      <p className={styles.footer}>{model.footer}</p>
    </ScreenFrame>
  );
}

function Entry({ entry }: { entry: EntryModel }) {
  return (
    <a className={entry.primary ? styles.primaryEntry : styles.entry} href={entry.href}>
      <span className={styles.icon} aria-hidden="true">
        <Icon name={entry.icon} size={28} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>{entry.label}</span>
        <span className={styles.description}>{entry.description}</span>
      </span>
      <Icon name="forward" className={styles.chevron} />
    </a>
  );
}
