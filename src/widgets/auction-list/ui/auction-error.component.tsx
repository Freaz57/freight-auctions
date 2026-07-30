import { CircleAlert, RotateCcw } from 'lucide-react';
import type { AuctionErrorProps } from './auction-list.types';

export function AuctionError({ message, onRetry }: AuctionErrorProps) {
  return (
    <section className="state-panel state-panel--error">
      <span className="state-panel__icon"><CircleAlert size={30} /></span>
      <h2>Не удалось загрузить аукционы</h2>
      <p>{message}</p>
      <button className="button button--dark" type="button" onClick={onRetry}>
        <RotateCcw size={17} />
        Повторить
      </button>
    </section>
  );
}
