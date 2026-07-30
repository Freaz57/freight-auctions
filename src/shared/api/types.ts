import type { components } from './schema';

export type AuctionListRequest =
  components['schemas']['AuctionListRequest'];
export type AuctionListResponse =
  components['schemas']['AuctionListResponseBase'];
export type AuctionListItem = components['schemas']['AuctionListItem'];
export type AuctionDetail = components['schemas']['AuctionShowResponse'];
export type BetListResponse = components['schemas']['BetListResponse'];
export type BetItem = components['schemas']['BetItem'];
export type SetBetRequest = components['schemas']['SetBetRequest'];
export type ProblemDetail = components['schemas']['ProblemDetail'];
export type ValidationProblem = components['schemas']['ValidationProblem'];
