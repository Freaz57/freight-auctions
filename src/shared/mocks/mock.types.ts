export interface SeedAuction {
  uuid: string;
  cargoNumber: string;
  type: 'Request' | 'Up' | 'Down' | 'FixPrice';
  status:
    | 'Planning'
    | 'Auction'
    | 'DeterminateWinner'
    | 'WaitDeal'
    | 'InProgress'
    | 'Finished'
    | 'Stopped'
    | 'Canceled';
  userStatus:
    | 'NotParticipating'
    | 'Leading'
    | 'Losing'
    | 'Winner'
    | 'Confirmed'
    | 'Unknown';
  loadCity: string;
  unloadCity: string;
  loadAddress: string;
  unloadAddress: string;
  loadDate: string;
  unloadDate: string;
  cargoName: string;
  weight: number;
  volume: number;
  bodyType: string;
  distance: number;
  currentPrice: number;
  canSetBet: boolean;
  hasBet: boolean;
  organizer: string;
  hideHistory?: boolean;
  hideContacts?: boolean;
  hideCargoPrice?: boolean;
}
