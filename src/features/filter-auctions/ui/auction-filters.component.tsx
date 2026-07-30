import { X } from 'lucide-react';
import styles from './auction-filters.module.scss';
import {
  auctionStatusCodeMap,
  auctionStatusLabels,
  auctionTypeLabels,
  cities,
  tradingStatusLabels
} from '@entities/auction/model/auction-dictionaries';
import {
  parseAuctionSearch
} from '../model/auction-search';
import { classNames } from '@shared/lib/class-names';
import type { AuctionFiltersProps } from './auction-filters.types';

function optionalValue(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === 'string' && value !== '' ? value : undefined;
}

export function AuctionFilters({
  search,
  isOpen,
  onApply,
  onClose,
  onReset
}: AuctionFiltersProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onApply(
      parseAuctionSearch({
        page: 1,
        cargo_num: optionalValue(formData, 'cargo_num'),
        status: optionalValue(formData, 'status'),
        statuses: optionalValue(formData, 'statuses'),
        auc_type: optionalValue(formData, 'auc_type'),
        load_city: optionalValue(formData, 'load_city'),
        unload_city: optionalValue(formData, 'unload_city'),
        load_date_from: optionalValue(formData, 'load_date_from'),
        load_date_to: optionalValue(formData, 'load_date_to'),
        is_available: optionalValue(formData, 'is_available'),
        is_bidder: optionalValue(formData, 'is_bidder'),
        current_price_from: optionalValue(formData, 'current_price_from'),
        current_price_to: optionalValue(formData, 'current_price_to')
      })
    );
  };

  return (
    <>
      <button
        className={classNames(styles, 'filter-overlay', isOpen && 'filter-overlay--visible')}
        type="button"
        aria-label="Закрыть фильтры"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />
      <aside
        aria-hidden={!isOpen}
        aria-labelledby="auction-filters-title"
        aria-modal="true"
        className={classNames(styles, 'filters-panel', isOpen && 'filters-panel--open')}
        inert={!isOpen}
        role="dialog"
      >
        <div className={styles['filters-panel__header']}>
          <div>
            <span className={styles.eyebrow}>Параметры выдачи</span>
            <h2 id="auction-filters-title">Фильтры</h2>
          </div>
          <button
            className={classNames(styles, 'icon-button', 'filters-panel__close')}
            type="button"
            aria-label="Закрыть фильтры"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form className={styles['filters-form']} key={JSON.stringify(search)} onSubmit={handleSubmit}>
          <label className={classNames(styles, 'field', 'field--wide')}>
            <span>Номер заявки</span>
            <input
              defaultValue={search.cargo_num ?? ''}
              name="cargo_num"
              placeholder="Например, CF-260801"
            />
          </label>

          <label className={styles.field}>
            <span>Мой статус</span>
            <select defaultValue={search.status ?? ''} name="status">
              <option value="">Все статусы</option>
              {Object.entries(tradingStatusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span>Статус аукциона</span>
            <select defaultValue={search.statuses ?? ''} name="statuses">
              <option value="">Все статусы</option>
              {Object.entries(auctionStatusLabels)
                .filter(([value]) => value !== 'Unknown')
                .map(([value, label]) => (
                  <option
                    key={value}
                    value={auctionStatusCodeMap[value as keyof typeof auctionStatusCodeMap]}
                  >
                    {label}
                  </option>
                ))}
            </select>
          </label>

          <label className={classNames(styles, 'field', 'field--wide')}>
            <span>Тип аукциона</span>
            <select defaultValue={search.auc_type ?? ''} name="auc_type">
              <option value="">Все типы</option>
              {Object.entries(auctionTypeLabels)
                .filter(([value]) => value !== 'Unknown')
                .map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
            </select>
          </label>

          <label className={styles.field}>
            <span>Откуда</span>
            <select defaultValue={search.load_city ?? ''} name="load_city">
              <option value="">Любой город</option>
              {cities.map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span>Куда</span>
            <select defaultValue={search.unload_city ?? ''} name="unload_city">
              <option value="">Любой город</option>
              {cities.map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span>Погрузка от</span>
            <input
              defaultValue={search.load_date_from ?? ''}
              name="load_date_from"
              type="date"
            />
          </label>

          <label className={styles.field}>
            <span>Погрузка до</span>
            <input
              defaultValue={search.load_date_to ?? ''}
              name="load_date_to"
              type="date"
            />
          </label>

          <label className={styles.field}>
            <span>Цена от, ₽</span>
            <input
              defaultValue={search.current_price_from ?? ''}
              min="0"
              name="current_price_from"
              placeholder="0"
              type="number"
            />
          </label>

          <label className={styles.field}>
            <span>Цена до, ₽</span>
            <input
              defaultValue={search.current_price_to ?? ''}
              min="0"
              name="current_price_to"
              placeholder="300 000"
              type="number"
            />
          </label>

          <label className={styles.field}>
            <span>Доступность</span>
            <select defaultValue={search.is_available ?? ''} name="is_available">
              <option value="">Все аукционы</option>
              <option value="true">Можно сделать ставку</option>
              <option value="false">Ставка недоступна</option>
            </select>
          </label>

          <label className={styles.field}>
            <span>Участие</span>
            <select defaultValue={search.is_bidder ?? ''} name="is_bidder">
              <option value="">Любое</option>
              <option value="true">Участвую</option>
              <option value="false">Не участвую</option>
            </select>
          </label>

          <div className={styles['filters-form__actions']}>
            <button className={classNames(styles, 'button', 'button--ghost')} type="button" onClick={onReset}>
              Сбросить
            </button>
            <button className={classNames(styles, 'button', 'button--primary')} type="submit">
              Показать
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
