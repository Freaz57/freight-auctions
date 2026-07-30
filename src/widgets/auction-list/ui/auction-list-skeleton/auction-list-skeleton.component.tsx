import { classNames } from '@shared/lib/class-names';
import styles from './auction-list-skeleton.module.scss';

export function AuctionListSkeleton() {
  return (
    <div className={styles['auction-grid']} aria-label="Загрузка аукционов" aria-busy="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div className={classNames(styles, 'auction-card', 'auction-card--skeleton')} key={index}>
          <div className={classNames(styles, 'skeleton', 'skeleton--label')} />
          <div className={classNames(styles, 'skeleton', 'skeleton--title')} />
          <div className={classNames(styles, 'skeleton', 'skeleton--route')} />
          <div className={classNames(styles, 'skeleton', 'skeleton--details')} />
          <div className={classNames(styles, 'skeleton', 'skeleton--footer')} />
        </div>
      ))}
    </div>
  );
}
