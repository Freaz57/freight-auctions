import { queryOptions } from '@tanstack/react-query';
import type { AuctionListRequest } from '@shared/api/types';
import { fetchAuction, fetchAuctions, fetchBets } from './auction.api';

export const auctionKeys = {
  all: ['auctions'] as const,
  lists: () => [...auctionKeys.all, 'list'] as const,
  list: (request: AuctionListRequest) =>
    [...auctionKeys.lists(), request] as const,
  details: () => [...auctionKeys.all, 'detail'] as const,
  detail: (auctionUuid: string) =>
    [...auctionKeys.details(), auctionUuid] as const,
  bets: (auctionUuid: string) =>
    [...auctionKeys.detail(auctionUuid), 'bets'] as const
};

export const auctionListQueryOptions = (request: AuctionListRequest) =>
  queryOptions({
    queryKey: auctionKeys.list(request),
    queryFn: () => fetchAuctions(request),
    placeholderData: (previousData) => previousData
  });

export const auctionDetailQueryOptions = (auctionUuid: string) =>
  queryOptions({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => fetchAuction(auctionUuid)
  });

export const auctionBetsQueryOptions = (auctionUuid: string) =>
  queryOptions({
    queryKey: auctionKeys.bets(auctionUuid),
    queryFn: () => fetchBets(auctionUuid)
  });
