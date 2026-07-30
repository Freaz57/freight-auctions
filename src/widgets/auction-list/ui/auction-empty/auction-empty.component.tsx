import { PackageSearch } from 'lucide-react';
import styles from './auction-empty.module.scss';
import { classNames } from '@shared/lib/class-names';
import type { AuctionEmptyProps } from './auction-empty.types';

export function AuctionEmpty({ onReset }: AuctionEmptyProps) {
  return (
    <section className={styles['state-panel']}>
      <span className={styles['state-panel__icon']}><PackageSearch size={30} /></span>
      <h2>Подходящих аукционов не найдено</h2>
      <p>Попробуйте изменить города, даты или диапазон цены.</p>
      <button className={classNames(styles, 'button', 'button--dark')} type="button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </section>
  );
}
