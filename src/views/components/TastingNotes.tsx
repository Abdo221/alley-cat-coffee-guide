import { useState } from 'react';
import styles from './TastingNotes.module.css';

interface TastingNotesProps {
  label: string;
  hint: string;
  notes: { term: string; meaning: string }[];
}

/** The drink's tasting words. Tapping one explains it in a sentence. */
export function TastingNotes({ label, hint, notes }: TastingNotesProps) {
  const [selected, setSelected] = useState(0);
  const explained = notes[selected];
  if (!explained) return null;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.label}>{label}</h2>
        <span className={styles.hint}>{hint}</span>
      </div>
      <div className={styles.words}>
        {notes.map((note, index) => (
          <button
            key={note.term}
            type="button"
            className={styles.word}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {note.term}
          </button>
        ))}
      </div>
      <p className={styles.meaning} aria-live="polite">
        <strong>{explained.term}:</strong> {explained.meaning}
      </p>
    </section>
  );
}
