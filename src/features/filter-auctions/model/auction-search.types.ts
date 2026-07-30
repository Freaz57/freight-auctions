import type { z } from 'zod';
import type { auctionSearchSchema } from './auction-search';

export type AuctionSearch = z.output<typeof auctionSearchSchema>;
