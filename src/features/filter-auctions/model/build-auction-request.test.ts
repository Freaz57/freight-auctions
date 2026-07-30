import { describe, expect, it } from 'vitest';
import { parseAuctionSearch } from './auction-search';
import { buildAuctionListRequest } from './build-auction-request';

describe('buildAuctionListRequest', () => {
  it('maps URL state to the OpenAPI request contract', () => {
    const request = buildAuctionListRequest(
      parseAuctionSearch({
        page: '2',
        status: 'Leading',
        statuses: '2',
        auc_type: 'Down',
        load_date_from: '2026-08-01',
        load_date_to: '2026-08-03',
        is_available: 'false'
      })
    );

    expect(request).toEqual(
      expect.objectContaining({
        page: 2,
        per_page: 6,
        status: ['Leading'],
        statuses: [2],
        auc_type: ['Down'],
        load_date_from: '2026-08-01T00:00:00.000Z',
        load_date_to: '2026-08-03T23:59:59.999Z',
        is_available: false
      })
    );
  });
});
