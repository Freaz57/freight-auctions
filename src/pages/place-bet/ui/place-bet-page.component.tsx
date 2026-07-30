import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, MapPin, ShieldCheck, Truck } from 'lucide-react';
import styles from './place-bet-page.module.scss';
import { auctionDetailQueryOptions } from '@entities/auction/api/auction.queries';
import { auctionTypeLabels } from '@entities/auction/model/auction-dictionaries';
import { PlaceBetForm } from '@features/place-bet/ui/place-bet-form.component';
import { formatDate, formatMoney } from '@shared/lib/format';
import { classNames } from '@shared/lib/class-names';

export function PlaceBetPage() {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid/bet' });
  const query = useQuery(auctionDetailQueryOptions(auctionUuid));

  if (!query.data) {
    return <div><div className={classNames(styles, 'detail-card', 'detail-loading')}>Загружаем аукцион…</div></div>;
  }

  const auction = query.data;
  const currentPrice = auction.trading.price?.current;
  const hasBet = auction.trading.your?.bet ?? false;
  const load = auction.routes.find((point) => point.op_type === 'Loading');
  const unload = auction.routes.find((point) => point.op_type === 'Unloading');
  const cargo = load?.cargo;

  return (
    <div className={styles['bet-page']}>
      <Link
        className={styles['back-link']}
        params={{ auctionUuid }}
        to="/auctions/$auctionUuid"
      >
        <ArrowLeft size={16} />
        Вернуться к аукциону
      </Link>

      <div className={styles['bet-page__layout']}>
        <section className={styles['bet-page__main']}>
          <span className={styles.eyebrow}>Защищённое действие</span>
          <h1>{hasBet ? 'Изменить ставку' : 'Сделать ставку'}</h1>
          <p className={styles['bet-page__lead']}>
            Проверьте параметры рейса и укажите итоговую стоимость перевозки.
          </p>

          <div className={styles['bet-context-card']}>
            <div className={styles['bet-context-card__header']}>
              <div>
                <span>{auctionTypeLabels[auction.main.auc_type ?? 'Unknown']}</span>
                <strong>{auction.main.cargo_num}</strong>
              </div>
              <div>
                <span>Текущая цена</span>
                <strong>{formatMoney(currentPrice)}</strong>
              </div>
            </div>
            <div className={styles['compact-route']}>
              <div><MapPin /><span>{load?.location?.city_name}</span></div>
              <ArrowRight />
              <div><MapPin /><span>{unload?.location?.city_name}</span></div>
            </div>
            <div className={styles['compact-details']}>
              <span><Truck /> {cargo?.name}</span>
              <span>{cargo?.weight ? `${Number(cargo.weight)} т` : 'Вес не указан'}</span>
              <span>{formatDate(load?.start_date)}</span>
            </div>
          </div>

          <PlaceBetForm auction={auction} auctionUuid={auctionUuid} />
        </section>

        <aside className={styles['bet-security-card']}>
          <span><ShieldCheck size={24} /></span>
          <h2>Перед подтверждением</h2>
          <ul>
            <li>Ставка указывается с НДС</li>
            <li>Новая ставка появится в истории торгов</li>
            <li>Текущая цена обновится сразу после ответа API</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
