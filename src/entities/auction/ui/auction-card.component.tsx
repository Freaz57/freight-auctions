import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Box,
  CalendarDays,
  ChevronRight,
  MapPin,
  Truck
} from 'lucide-react';
import { formatDate, formatMoney } from '@shared/lib/format';
import type { AuctionCardProps } from './auction-card.types';

const actionLabels = {
  create: 'Сделать ставку',
  edit: 'Изменить ставку',
  view: 'Смотреть ставки',
  disabled: 'Ставки недоступны'
} as const;

export function AuctionCard({ auction }: AuctionCardProps) {
  const actionTo =
    auction.action === 'create' || auction.action === 'edit'
      ? '/auctions/$auctionUuid/bet'
      : '/auctions/$auctionUuid';

  return (
    <article className="auction-card">
      <div className="auction-card__top">
        <div>
          <div className="auction-card__meta">
            <span className={`status-dot status-dot--${auction.status}`} />
            <span>{auction.statusLabel}</span>
            <span className="meta-divider">/</span>
            <span>{auction.typeLabel}</span>
          </div>
          <Link
            className="auction-card__number"
            params={{ auctionUuid: auction.uuid }}
            preload="intent"
            to="/auctions/$auctionUuid"
          >
            {auction.cargoNumber}
            <ChevronRight size={19} />
          </Link>
          <span className="auction-card__organizer">{auction.organizer}</span>
        </div>
        <span className={`user-status user-status--${auction.userStatus}`}>
          {auction.userStatusLabel}
        </span>
      </div>

      <div className="route-line">
        <div className="route-line__point">
          <span className="route-line__icon route-line__icon--load">
            <MapPin size={15} />
          </span>
          <div>
            <strong>{auction.loadCity}</strong>
            <span>{formatDate(auction.loadDate)}</span>
          </div>
        </div>
        <div className="route-line__track">
          <span />
          <Truck size={17} />
          <span />
        </div>
        <div className="route-line__point route-line__point--end">
          <span className="route-line__icon">
            <MapPin size={15} />
          </span>
          <div>
            <strong>{auction.unloadCity}</strong>
            <span>{formatDate(auction.unloadDate)}</span>
          </div>
        </div>
      </div>

      <div className="auction-card__details">
        <div className="cargo-summary">
          <span className="detail-icon"><Box size={18} /></span>
          <div>
            <strong>{auction.cargoName}</strong>
            <span>
              {auction.cargoDetails} · {auction.bodyType}
            </span>
          </div>
        </div>
        <div className="deadline-summary">
          <CalendarDays size={17} />
          <span>До {formatDate(auction.stopTime)}</span>
        </div>
      </div>

      <div className="auction-card__footer">
        <div className="price-block">
          <span>Текущая цена</span>
          <strong>{formatMoney(auction.currentPrice)}</strong>
          <small>
            {auction.pricePerKm == null
              ? 'Цена за км не указана'
              : `${formatMoney(auction.pricePerKm)} / км`}
          </small>
        </div>
        {auction.action === 'disabled' ? (
          <button className="button button--disabled" disabled type="button">
            {actionLabels[auction.action]}
          </button>
        ) : (
          <Link
            className={`button ${
              auction.action === 'view' ? 'button--secondary' : 'button--dark'
            }`}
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
