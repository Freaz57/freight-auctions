import { z } from 'zod';
import type { AuctionSearch } from './auction-search.types';

const optionalText = z.string().trim().max(100).optional().catch(undefined);
const optionalNonNegative = z.coerce
  .number()
  .finite()
  .min(0)
  .optional()
  .catch(undefined);

export const auctionSearchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  cargo_num: optionalText,
  status: z
    .enum([
      'NotParticipating',
      'Leading',
      'Losing',
      'OnPending',
      'Confirmed',
      'ChoosingWinner',
      'Winner',
      'Accepted',
      'Unknown'
    ])
    .optional()
    .catch(undefined),
  statuses: z.coerce.number().int().min(1).max(8).optional().catch(undefined),
  auc_type: z
    .enum(['Request', 'Up', 'Down', 'FixPrice'])
    .optional()
    .catch(undefined),
  load_city: optionalText,
  unload_city: optionalText,
  load_date_from: optionalText,
  load_date_to: optionalText,
  is_available: z.enum(['true', 'false']).optional().catch(undefined),
  is_bidder: z.enum(['true', 'false']).optional().catch(undefined),
  current_price_from: optionalNonNegative,
  current_price_to: optionalNonNegative
});

export function parseAuctionSearch(search: unknown): AuctionSearch {
  return auctionSearchSchema.parse(search);
}
