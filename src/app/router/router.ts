import {
  createRootRouteWithContext,
  createRoute,
  createRouter
} from '@tanstack/react-router';
import { AppLayout } from '@app/ui/app-layout.component';
import { parseAuctionSearch } from '@features/filter-auctions';
import { AuctionListPage } from '@pages/auction-list';
import { AuctionDetailPage } from '@pages/auction-detail';
import { PlaceBetPage } from '@pages/place-bet';
import { NotFoundPage } from '@pages/not-found';
import { auctionDetailQueryOptions } from '@entities/auction';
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

const auctionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid',
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      auctionDetailQueryOptions(params.auctionUuid)
    ),
  component: AuctionDetailPage
});

const placeBetRoute = createRoute({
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
