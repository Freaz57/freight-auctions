import {
  auctionStatusLabels,
  auctionTypeLabels,
  tradingStatusLabels
} from './auction-dictionaries';

export interface AuctionCardViewModel {
  uuid: string;
  cargoNumber: string;
  type: keyof typeof auctionTypeLabels;
  typeLabel: string;
  status: keyof typeof auctionStatusLabels;
  statusLabel: string;
  userStatus: keyof typeof tradingStatusLabels;
  userStatusLabel: string;
  loadCity: string;
  unloadCity: string;
  loadDate?: string;
  unloadDate?: string;
  cargoName: string;
  cargoDetails: string;
  bodyType: string;
  currentPrice: number | null;
  pricePerKm: number | null;
  hasBet: boolean;
  canSetBet: boolean;
  organizer: string;
  stopTime?: string;
  action: 'create' | 'edit' | 'view' | 'disabled';
}
