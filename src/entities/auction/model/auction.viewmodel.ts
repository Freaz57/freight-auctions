import type { AuctionListItem } from '@shared/api/types';
import {
  auctionStatusLabels,
  auctionTypeLabels,
  tradingStatusLabels
} from './auction-dictionaries';
import type { AuctionCardViewModel } from './auction.types';

function validKey<T extends object>(
  dictionary: T,
  value: string | undefined,
  fallback: keyof T
): keyof T {
  return value && value in dictionary ? (value as keyof T) : fallback;
}

export function mapAuctionToCard(
  auction: AuctionListItem
): AuctionCardViewModel {
  const type = validKey(auctionTypeLabels, auction.main?.auc_type, 'Unknown');
  const status = validKey(
    auctionStatusLabels,
    auction.trading?.status,
    'Unknown'
  );
  const userStatus = validKey(
    tradingStatusLabels,
    auction.trading?.status_mobile,
    'Unknown'
  );
  const hasBet = auction.trading?.your?.bet ?? false;
  const canSetBet = auction.trading?.can_set_bet ?? false;
  const currentPrice = auction.trading?.price?.current ?? null;

  return {
    uuid: auction.main?.order_uid ?? '',
    cargoNumber: auction.main?.cargo_num ?? 'Без номера',
    type,
    typeLabel: auctionTypeLabels[type],
    status,
    statusLabel: auctionStatusLabels[status],
    userStatus,
    userStatusLabel: tradingStatusLabels[userStatus],
    loadCity: auction.route?.load?.city ?? 'Точка не указана',
    unloadCity: auction.route?.unload?.city ?? 'Точка не указана',
    loadDate: auction.route?.load?.date,
    unloadDate: auction.route?.unload?.date,
    cargoName: auction.cargo?.name ?? 'Груз не указан',
    cargoDetails: [
      auction.cargo?.weight != null ? `${auction.cargo.weight} т` : null,
      auction.cargo?.volume != null ? `${auction.cargo.volume} м³` : null
    ]
      .filter(Boolean)
      .join(' · '),
    bodyType: auction.cargo?.body_type ?? 'Кузов не указан',
    currentPrice,
    pricePerKm: auction.main?.price_per_km ?? null,
    hasBet,
    canSetBet,
    organizer: auction.organizer?.is_hide_organization
      ? 'Организатор скрыт'
      : (auction.organizer?.organization_name ?? 'Организатор не указан'),
    stopTime: auction.trading?.stop_time,
    action: canSetBet ? (hasBet ? 'edit' : 'create') : currentPrice ? 'view' : 'disabled'
  };
}
