import { useLanguageSwitch } from '../../hooks/useLanguageSwitch';
import styles from './LanguageSwitch.module.css';

/** The café's languages side by side. Hidden when the café offers only one. */
export function LanguageSwitch({ label }: { label: string }) {
  const choices = useLanguageSwitch();
  if (choices.length === 0) return null;

  return (
    <div className={styles.switch} role="group" aria-label={label}>
      {choices.map((choice) => (
        <button
          key={choice.code}
          type="button"
          lang={choice.code}
          className={styles.option}
          aria-pressed={choice.selected}
          onClick={choice.choose}
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
