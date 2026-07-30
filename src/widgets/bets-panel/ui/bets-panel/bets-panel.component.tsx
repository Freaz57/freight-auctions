import { useQuery } from '@tanstack/react-query';
import { Ban, Crown, EyeOff, History, Trophy, Users } from 'lucide-react';
import { auctionBetsQueryOptions } from '@entities/auction/api/auction.queries';
import { formatDate, formatMoney } from '@shared/lib/format';
import { classNames } from '@shared/lib/class-names';
import styles from './bets-panel.module.scss';
import type { BetsPanelProps } from './bets-panel.types';

export function BetsPanel({ auctionUuid, hidden }: BetsPanelProps) {
  const query = useQuery({
    ...auctionBetsQueryOptions(auctionUuid),
    enabled: !hidden
  });

  if (hidden) {
    return (
      <section className={styles['detail-card']} id="bets">
        <div className={styles['section-heading']}>
          <span className={styles['section-heading__icon']}><EyeOff size={20} /></span>
          <div>
            <span className={styles.eyebrow}>Ограничение организатора</span>
            <h2>История ставок скрыта</h2>
          </div>
        </div>
        <div className={styles['inline-notice']}>
          Участники и цены станут доступны, когда организатор откроет историю.
        </div>
      </section>
    );
  }

  if (query.isPending) {
    return (
      <section className={styles['detail-card']} id="bets" aria-busy="true">
        <div className={classNames(styles, 'skeleton', 'skeleton--title')} />
        <div className={classNames(styles, 'skeleton', 'skeleton--details')} />
      </section>
    );
  }

  if (query.isError) {
    return (
      <section className={styles['detail-card']} id="bets">
        <h2>История ставок</h2>
        <div className={classNames(styles, 'inline-notice', 'inline-notice--error')}>
          Не удалось загрузить ставки.
          <button type="button" onClick={() => void query.refetch()}>
            Повторить
          </button>
        </div>
      </section>
    );
  }

  const bets = query.data.bets;
  const participantCount = new Set(
    bets.map((bet) => bet.subscriber_id).filter(Boolean)
  ).size;

  return (
    <section className={styles['detail-card']} id="bets">
      <div className={classNames(styles, 'section-heading', 'section-heading--split')}>
        <div className={styles['section-heading__main']}>
          <span className={styles['section-heading__icon']}><History size={20} /></span>
          <div>
            <span className={styles.eyebrow}>Ход торгов</span>
            <h2>История ставок</h2>
          </div>
        </div>
        <div className={styles['participant-count']}>
          <Users size={17} />
          <strong>{participantCount}</strong>
          <span>участника</span>
        </div>
      </div>

      {bets.length === 0 ? (
        <div className={styles['bets-empty']}>
          <History size={25} />
          <strong>Ставок пока нет</strong>
          <span>Вы можете стать первым участником аукциона.</span>
        </div>
      ) : (
        <div>
          <div className={styles['bets-table__head']}>
            <span>Перевозчик</span>
            <span>Цена</span>
            <span>Место</span>
            <span>Время</span>
          </div>
          {bets.map((bet) => (
            <article
              className={classNames(styles, 'bet-row', bet.is_rejected && 'bet-row--canceled')}
              key={bet.id}
            >
              <div className={styles['bet-carrier']}>
                <span className={styles['bet-carrier__avatar']}>
                  {(bet.organization_name || 'П').slice(0, 1)}
                </span>
                <div>
                  <strong>{bet.organization_name || 'Перевозчик не указан'}</strong>
                  <small>ИНН {bet.organization_inn || '—'}</small>
                </div>
                {bet.is_win ? (
                  <span className={styles['winner-label']}><Crown size={14} /> Победитель</span>
                ) : null}
                {bet.is_rejected ? (
                  <span className={styles['canceled-label']}><Ban size={14} /> Отменена</span>
                ) : null}
              </div>
              <div className={styles['bet-price']}>
                <strong>{formatMoney(bet.price_with_vat)}</strong>
                <span>{formatMoney(bet.price_no_vat)} без НДС</span>
              </div>
              <div className={styles['bet-place']}>
                {bet.place === 1 ? <Trophy size={16} /> : null}
                <strong>{bet.place == null ? '—' : `#${bet.place}`}</strong>
              </div>
              <time>{formatDate(bet.created_at)}</time>
              {bet.cancel_reason ? (
                <p className={styles['bet-row__reason']}>{bet.cancel_reason}</p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
