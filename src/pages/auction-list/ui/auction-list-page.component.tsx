import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { auctionListRoute } from '@app/router/router';
import { auctionListQueryOptions } from '@entities/auction/api/auction.queries';
import { mapAuctionToCard } from '@entities/auction/model/auction.viewmodel';
import {
  buildAuctionListRequest,
  countActiveFilters
} from '@features/filter-auctions/model/build-auction-request';
import { parseAuctionSearch } from '@features/filter-auctions/model/auction-search';
import { AuctionFilters } from '@features/filter-auctions/ui/auction-filters.component';
import { AuctionCard } from '@entities/auction/ui/auction-card.component';
import { AuctionListSkeleton } from '@widgets/auction-list/ui/auction-list-skeleton.component';
import { AuctionEmpty } from '@widgets/auction-list/ui/auction-empty.component';
import { AuctionError } from '@widgets/auction-list/ui/auction-error.component';
import { Pagination } from '@shared/ui/pagination.component';
import { useUiStore } from '@shared/model/ui-store';
import { ApiError } from '@shared/api/api-client';

export function AuctionListPage() {
  const search = auctionListRoute.useSearch();
  const navigate = auctionListRoute.useNavigate();
  const request = useMemo(() => buildAuctionListRequest(search), [search]);
  const query = useQuery(auctionListQueryOptions(request));
  const isFilterOpen = useUiStore((state) => state.isFilterOpen);
  const openFilters = useUiStore((state) => state.openFilters);
  const closeFilters = useUiStore((state) => state.closeFilters);

  const activeFilters = countActiveFilters(search);
  const auctions = (query.data?.data ?? []).map(mapAuctionToCard);
  const meta = query.data?.meta;

  const resetFilters = () => {
    void navigate({ search: parseAuctionSearch({ page: 1 }) });
    closeFilters();
  };

  return (
    <div className="list-page">
      <section className="list-hero">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} />
            Рабочее пространство перевозчика
          </span>
          <h1>Грузовые аукционы</h1>
          <p>
            Находите подходящие рейсы, следите за торгами и управляйте ставками.
          </p>
        </div>
        <div className="hero-stat">
          <span>Открыто сейчас</span>
          <strong>{query.data?.meta?.total ?? '—'}</strong>
          <small>аукционов в выдаче</small>
        </div>
      </section>

      <div className="list-toolbar">
        <div>
          <strong>
            {meta?.total == null ? 'Загружаем предложения' : `${meta.total} предложений`}
          </strong>
          <span>Данные обновляются через локальный API-мок</span>
        </div>
        <button className="button button--filter" type="button" onClick={openFilters}>
          <SlidersHorizontal size={17} />
          Фильтры
          {activeFilters > 0 ? <b>{activeFilters}</b> : null}
        </button>
      </div>

      <div className="list-layout">
        <AuctionFilters
          isOpen={isFilterOpen}
          search={search}
          onApply={(nextSearch) => {
            void navigate({ search: nextSearch });
            closeFilters();
          }}
          onClose={closeFilters}
          onReset={resetFilters}
        />

        <div className={`list-results ${query.isPlaceholderData ? 'list-results--updating' : ''}`}>
          {query.isPending ? <AuctionListSkeleton /> : null}
          {query.isError ? (
            <AuctionError
              message={
                query.error instanceof ApiError
                  ? query.error.problem.message
                  : 'Проверьте подключение и повторите попытку.'
              }
              onRetry={() => void query.refetch()}
            />
          ) : null}
          {query.isSuccess && auctions.length === 0 ? (
            <AuctionEmpty onReset={resetFilters} />
          ) : null}
          {query.isSuccess && auctions.length > 0 ? (
            <>
              <div className="auction-grid">
                {auctions.map((auction) => (
                  <AuctionCard auction={auction} key={auction.uuid} />
                ))}
              </div>
              <div className="results-footer">
                <span>
                  Показаны {meta?.from ?? 0}–{meta?.to ?? 0} из {meta?.total ?? 0}
                </span>
                <Pagination
                  page={meta?.current_page ?? search.page}
                  totalPages={meta?.last_page ?? 1}
                  onChange={(page) => {
                    void navigate({ search: (previous) => ({ ...previous, page }) });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
