import { describe, expect, it } from 'vitest';
import { parseAuctionSearch } from './auction-search';

describe('parseAuctionSearch', () => {
  it('coerces known values from URL strings', () => {
    expect(
      parseAuctionSearch({
        page: '3',
        statuses: '2',
        current_price_from: '120000',
        is_available: 'true'
      })
    ).toMatchObject({
      page: 3,
      statuses: 2,
      current_price_from: 120000,
      is_available: 'true'
    });
  });

  it('uses safe fallbacks for invalid search params', () => {
    const result = parseAuctionSearch({
      page: '-4',
      statuses: 'wrong',
      status: 'DefinitelyNotAStatus',
      current_price_to: '-100'
    });

    expect(result.page).toBe(1);
    expect(result.statuses).toBeUndefined();
    expect(result.status).toBeUndefined();
    expect(result.current_price_to).toBeUndefined();
  });
});
