export interface AuctionEmptyProps {
  onReset: () => void;
}

export interface AuctionErrorProps {
  message: string;
  onRetry: () => void;
}
