import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Box,
  CalendarDays,
  CircleCheck,
  CircleMinus,
  ChevronRight,
  MapPin,
  Truck
} from 'lucide-react';
import { auctionDetailQueryOptions } from '../api/auction.queries';
import { formatDate, formatMoney } from '@shared/lib/format';
import { classNames } from '@shared/lib/class-names';
import styles from './auction-card.module.scss';
import type { AuctionCardProps } from './auction-card.types';

const actionLabels = {
  create: 'Сделать ставку',
  edit: 'Изменить ставку',
  view: 'Смотреть ставки',
  disabled: 'Ставки недоступны'
} as const;

export function AuctionCard({ auction }: AuctionCardProps) {
  const stepQuery = useQuery({
    ...auctionDetailQueryOptions(auction.uuid),
    enabled: Boolean(auction.uuid),
    select: (detail) => detail.trading.price?.step ?? null
  });
  const actionTo =
    auction.action === 'create' || auction.action === 'edit'
      ? '/auctions/$auctionUuid/bet'
      : '/auctions/$auctionUuid';
  const stepLabel =
    !auction.uuid || stepQuery.isError
      ? 'не указан'
      : stepQuery.isPending
        ? 'загрузка…'
        : formatMoney(stepQuery.data);

  return (
    <article className={styles['auction-card']}>
      <div className={styles['auction-card__top']}>
        <div>
          <div className={styles['auction-card__meta']}>
            <span className={classNames(styles, 'status-dot', `status-dot--${auction.status}`)} />
            <span>{auction.statusLabel}</span>
            <span className={styles['meta-divider']}>/</span>
            <span>{auction.typeLabel}</span>
          </div>
          <Link
            className={styles['auction-card__number']}
            params={{ auctionUuid: auction.uuid }}
            preload="intent"
            to="/auctions/$auctionUuid"
          >
            {auction.cargoNumber}
            <ChevronRight size={19} />
          </Link>
          <span className={styles['auction-card__organizer']}>{auction.organizer}</span>
        </div>
        <div className={styles['auction-card__statuses']}>
          <span className={classNames(styles, 'user-status', `user-status--${auction.userStatus}`)}>
            {auction.userStatusLabel}
          </span>
          <span
            className={classNames(
              styles,
              'own-bet',
              auction.hasBet ? 'own-bet--present' : 'own-bet--absent'
            )}
          >
            {auction.hasBet ? <CircleCheck size={14} /> : <CircleMinus size={14} />}
            Моя ставка: {auction.hasBet ? 'есть' : 'нет'}
          </span>
        </div>
      </div>

      <div className={styles['route-line']}>
        <div className={styles['route-line__point']}>
          <span className={classNames(styles, 'route-line__icon', 'route-line__icon--load')}>
            <MapPin size={15} />
          </span>
          <div>
            <strong>{auction.loadCity}</strong>
            <span>{formatDate(auction.loadDate)}</span>
          </div>
        </div>
        <div className={styles['route-line__track']}>
          <span />
          <Truck size={17} />
          <span />
        </div>
        <div className={classNames(styles, 'route-line__point', 'route-line__point--end')}>
          <span className={styles['route-line__icon']}>
            <MapPin size={15} />
          </span>
          <div>
            <strong>{auction.unloadCity}</strong>
            <span>{formatDate(auction.unloadDate)}</span>
          </div>
        </div>
      </div>

      <div className={styles['auction-card__details']}>
        <div className={styles['cargo-summary']}>
          <span className={styles['detail-icon']}><Box size={18} /></span>
          <div>
            <strong>{auction.cargoName}</strong>
            <span>
              {auction.cargoDetails} · {auction.bodyType}
            </span>
          </div>
        </div>
        <div className={styles['deadline-summary']}>
          <CalendarDays size={17} />
          <span>До {formatDate(auction.stopTime)}</span>
        </div>
      </div>

      <div className={styles['auction-card__footer']}>
        <div className={styles['price-block']}>
          <span>Текущая цена</span>
          <strong>{formatMoney(auction.currentPrice)}</strong>
          <small>
            {auction.pricePerKm == null
              ? 'Цена за км не указана'
              : `${formatMoney(auction.pricePerKm)} / км`}
          </small>
          <small>Шаг ставки — {stepLabel}</small>
        </div>
        {auction.action === 'disabled' ? (
          <button className={classNames(styles, 'button', 'button--disabled')} disabled type="button">
            {actionLabels[auction.action]}
          </button>
        ) : (
          <Link
            className={classNames(
              styles,
              'button',
              auction.action === 'view' ? 'button--secondary' : 'button--dark'
            )}
            hash={auction.action === 'view' ? 'bets' : undefined}
            params={{ auctionUuid: auction.uuid }}
            preload="intent"
            to={actionTo}
          >
            {actionLabels[auction.action]}
            <ArrowRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}
