export function AuctionListSkeleton() {
  return (
    <div className="auction-grid" aria-label="Загрузка аукционов" aria-busy="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div className="auction-card auction-card--skeleton" key={index}>
          <div className="skeleton skeleton--label" />
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--route" />
          <div className="skeleton skeleton--details" />
          <div className="skeleton skeleton--footer" />
        </div>
      ))}
    </div>
  );
}
