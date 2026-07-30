import {
  createRootRouteWithContext,
  createRoute,
  createRouter
} from '@tanstack/react-router';
import { AppLayout } from '@app/ui/app-layout.component';
import { parseAuctionSearch } from '@features/filter-auctions/model/auction-search';
import { AuctionListPage } from '@pages/auction-list/ui/auction-list-page.component';
import { AuctionDetailPage } from '@pages/auction-detail/ui/auction-detail-page.component';
import { PlaceBetPage } from '@pages/place-bet/ui/place-bet-page.component';
import { NotFoundPage } from '@pages/not-found/ui/not-found-page.component';
import { auctionDetailQueryOptions } from '@entities/auction/api/auction.queries';
import type { RouterContext } from './router.types';

const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: AppLayout,
  notFoundComponent: NotFoundPage
});

export const auctionListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: parseAuctionSearch,
  component: AuctionListPage
});

export const auctionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid',
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      auctionDetailQueryOptions(params.auctionUuid)
    ),
  component: AuctionDetailPage
});

export const placeBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bet',
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      auctionDetailQueryOptions(params.auctionUuid)
    ),
  component: PlaceBetPage
});

const routeTree = rootRoute.addChildren([
  auctionListRoute,
  auctionDetailRoute,
  placeBetRoute
]);

export const router = createRouter({
  routeTree,
  context: { queryClient: undefined! },
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 20_000,
  scrollRestoration: true
});
