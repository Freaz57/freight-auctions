import type { AuctionSearch } from '../model/auction-search.types';

export interface AuctionFiltersProps {
  search: AuctionSearch;
  isOpen: boolean;
  onApply: (search: AuctionSearch) => void;
  onClose: () => void;
  onReset: () => void;
}
