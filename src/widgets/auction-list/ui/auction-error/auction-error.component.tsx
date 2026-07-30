import { CircleAlert, RotateCcw } from 'lucide-react';
import styles from './auction-error.module.scss';
import { classNames } from '@shared/lib/class-names';
import type { AuctionErrorProps } from './auction-error.types';

export function AuctionError({ message, onRetry }: AuctionErrorProps) {
  return (
    <section className={classNames(styles, 'state-panel', 'state-panel--error')}>
      <span className={styles['state-panel__icon']}><CircleAlert size={30} /></span>
      <h2>Не удалось загрузить аукционы</h2>
      <p>{message}</p>
      <button className={classNames(styles, 'button', 'button--dark')} type="button" onClick={onRetry}>
        <RotateCcw size={17} />
        Повторить
      </button>
    </section>
  );
}
