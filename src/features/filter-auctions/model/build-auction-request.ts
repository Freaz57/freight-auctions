import type { AuctionListRequest } from '@shared/api/types';
import type { AuctionSearch } from './auction-search.types';

function dateBoundary(date: string | undefined, endOfDay = false) {
  if (!date) return undefined;
  return `${date}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`;
}

function asBoolean(value: 'true' | 'false' | undefined) {
  return value === undefined ? undefined : value === 'true';
}

export function buildAuctionListRequest(
  search: AuctionSearch
): AuctionListRequest {
  return {
    page: search.page,
    per_page: 6,
    cargo_num: search.cargo_num || undefined,
    status: search.status ? [search.status] : undefined,
    statuses: search.statuses ? [search.statuses] : undefined,
    auc_type: search.auc_type ? [search.auc_type] : undefined,
    load_city: search.load_city || undefined,
    unload_city: search.unload_city || undefined,
    load_date_from: dateBoundary(search.load_date_from),
    load_date_to: dateBoundary(search.load_date_to, true),
    is_available: asBoolean(search.is_available),
    is_bidder: asBoolean(search.is_bidder),
    current_price_from: search.current_price_from,
    current_price_to: search.current_price_to
  };
}

export function countActiveFilters(search: AuctionSearch) {
  return Object.entries(search).filter(
    ([key, value]) =>
      key !== 'page' && value !== undefined && value !== '' && value !== null
  ).length;
}
