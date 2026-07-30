import { describe, expect, it } from 'vitest';
import type { AuctionListItem } from '@shared/api/types';
import { mapAuctionToCard } from './auction.viewmodel';

describe('mapAuctionToCard', () => {
  it('derives the edit action when the user already has a bet', () => {
    const item: AuctionListItem = {
      main: {
        order_uid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1001',
        cargo_num: 'CF-42',
        auc_type: 'Down'
      },
      trading: {
        status: 'Auction',
        status_mobile: 'Leading',
        can_set_bet: true,
        your: { bet: true, last_bet: 100000 },
        price: { current: 100000 }
      }
    };

    const viewModel = mapAuctionToCard(item);

    expect(viewModel.action).toBe('edit');
    expect(viewModel.hasBet).toBe(true);
    expect(viewModel.statusLabel).toBe('Идут торги');
  });

  it('falls back safely when optional DTO fields are absent', () => {
    const viewModel = mapAuctionToCard({});

    expect(viewModel.cargoNumber).toBe('Без номера');
    expect(viewModel.currentPrice).toBeNull();
    expect(viewModel.action).toBe('disabled');
  });
});
