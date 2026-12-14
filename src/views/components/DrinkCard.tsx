import type { DrinkCardModel } from '../../hooks/drinkCards';
import styles from './DrinkCard.module.css';

/** A drink in a list: name and price, then how it was made and how it tastes. */
export function DrinkCard({ drink }: { drink: DrinkCardModel }) {
  return (
    <a className={styles.card} href={drink.href} data-tone={drink.tone ?? undefined}>
      <span className={styles.heading}>
        <span className={styles.name}>{drink.name}</span>
        <span className={styles.price}>{drink.price}</span>
      </span>
      {drink.chips.length > 0 ? (
        <span className={styles.chips}>
          {drink.chips.map((chip) => (
            <span key={`${chip.kind}-${chip.label}`} className={styles[chip.kind]}>
              {chip.label}
            </span>
          ))}
        </span>
      ) : (
        <span className={styles.summary}>{drink.summary}</span>
      )}
    </a>
  );
}
