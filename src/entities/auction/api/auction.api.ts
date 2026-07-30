import { apiRequest } from '@shared/api/api-client';
import type {
  AuctionDetail,
  AuctionListRequest,
  AuctionListResponse,
  BetListResponse,
  SetBetRequest
} from '@shared/api/types';

export function fetchAuctions(body: AuctionListRequest) {
  return apiRequest<AuctionListResponse>('/auctions/list', {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

export function fetchAuction(auctionUuid: string) {
  return apiRequest<AuctionDetail>(`/auctions/${auctionUuid}`);
}

export function fetchBets(auctionUuid: string, includeCanceled = true) {
  const search = new URLSearchParams({ all: String(includeCanceled) });
  return apiRequest<BetListResponse>(
    `/auctions/${auctionUuid}/bets?${search.toString()}`
  );
}

export function createBet(auctionUuid: string, body: SetBetRequest) {
  return apiRequest<void>(`/auctions/${auctionUuid}/bets`, {
    method: 'POST',
    body: JSON.stringify(body)
  });
}
