import type { FactModel } from '../../hooks/useDrinkScreen';
import styles from './FactList.module.css';

/** Questions about the drink that open to show their answer. The first one starts open. */
export function FactList({ label, facts }: { label: string; facts: FactModel[] }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.label}>{label}</h2>
      <div className={styles.list}>
        {facts.map((fact, index) => (
          <details key={fact.question} className={styles.fact} open={index === 0}>
            <summary className={styles.question}>{fact.question}</summary>
            <p className={styles.answer}>{fact.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
