import { PackageSearch } from 'lucide-react';
import type { AuctionEmptyProps } from './auction-list.types';

export function AuctionEmpty({ onReset }: AuctionEmptyProps) {
  return (
    <section className="state-panel">
      <span className="state-panel__icon"><PackageSearch size={30} /></span>
      <h2>Подходящих аукционов не найдено</h2>
      <p>Попробуйте изменить города, даты или диапазон цены.</p>
      <button className="button button--dark" type="button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </section>
  );
}
