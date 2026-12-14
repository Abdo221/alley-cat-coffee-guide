import { useClipboard } from '../../hooks/useClipboard';
import { useOrderScreen, type OrderAddress, type OrderScreenModel } from '../../hooks/useOrderScreen';
import { ButtonLink } from '../components/ButtonLink';
import { Loaded } from '../components/Loaded';
import { Note } from '../components/Note';
import { ScreenFrame } from '../components/ScreenFrame';
import { ScreenTitle } from '../components/ScreenTitle';
import layout from './layout.module.css';
import { MissingView } from './MissingView';
import styles from './OrderScreen.module.css';

export function OrderScreen({ address }: { address: OrderAddress }) {
  const screen = useOrderScreen(address);
  return (
    <Loaded state={screen}>
      {(model) => (model.kind === 'order' ? <OrderView model={model} /> : <MissingView model={model} />)}
    </Loaded>
  );
}

/** Order with confidence: the sentence to show the barista, in words they know. */
function OrderView({ model }: { model: OrderScreenModel }) {
  return (
    <ScreenFrame frame={model.frame}>
      <ScreenTitle title={model.title} helper={model.helper} />

      <section className={styles.card}>
        <div className={styles.cardTop}>
          {model.frame.tableLabel && <span className={styles.table}>{model.frame.tableLabel}</span>}
          <span className={styles.price}>{model.price}</span>
        </div>
        <p className={styles.sentence}>{model.sentence}</p>
        <p className={styles.drinkLine}>{model.drinkLine}</p>
      </section>

      <OrderMessage message={model.message} />
      <Note>{model.notSent}</Note>

      <div className={layout.bottom}>
        <ButtonLink href={model.another.href} variant="secondary">
          {model.another.label}
        </ButtonLink>
      </div>
    </ScreenFrame>
  );
}

/** The short line for staff, ready to copy. */
function OrderMessage({ message }: { message: OrderScreenModel['message'] }) {
  const { copied, copy } = useClipboard();
  return (
    <div className={styles.message}>
      <span className={styles.messageText}>
        <span className={styles.messageLabel}>{message.label}</span>
        <span>{message.text}</span>
      </span>
      <button type="button" className={styles.copy} data-copied={copied} onClick={() => copy(message.text)}>
        {copied ? message.copiedLabel : message.copyLabel}
      </button>
    </div>
  );
}
