import { useQuery } from '@tanstack/react-query';
import { Ban, Crown, EyeOff, History, Trophy, Users } from 'lucide-react';
import { auctionBetsQueryOptions } from '@entities/auction/api/auction.queries';
import { formatDate, formatMoney } from '@shared/lib/format';
import type { BetsPanelProps } from './bets-panel.types';

export function BetsPanel({ auctionUuid, hidden }: BetsPanelProps) {
  const query = useQuery({
    ...auctionBetsQueryOptions(auctionUuid),
    enabled: !hidden
  });

  if (hidden) {
    return (
      <section className="detail-card bets-section" id="bets">
        <div className="section-heading">
          <span className="section-heading__icon"><EyeOff size={20} /></span>
          <div>
            <span className="eyebrow">Ограничение организатора</span>
            <h2>История ставок скрыта</h2>
          </div>
        </div>
        <div className="inline-notice">
          Участники и цены станут доступны, когда организатор откроет историю.
        </div>
      </section>
    );
  }

  if (query.isPending) {
    return (
      <section className="detail-card bets-section" id="bets" aria-busy="true">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--details" />
      </section>
    );
  }

  if (query.isError) {
    return (
      <section className="detail-card bets-section" id="bets">
        <h2>История ставок</h2>
        <div className="inline-notice inline-notice--error">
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
    <section className="detail-card bets-section" id="bets">
      <div className="section-heading section-heading--split">
        <div className="section-heading__main">
          <span className="section-heading__icon"><History size={20} /></span>
          <div>
            <span className="eyebrow">Ход торгов</span>
            <h2>История ставок</h2>
          </div>
        </div>
        <div className="participant-count">
          <Users size={17} />
          <strong>{participantCount}</strong>
          <span>участника</span>
        </div>
      </div>

      {bets.length === 0 ? (
        <div className="bets-empty">
          <History size={25} />
          <strong>Ставок пока нет</strong>
          <span>Вы можете стать первым участником аукциона.</span>
        </div>
      ) : (
        <div className="bets-table">
          <div className="bets-table__head">
            <span>Перевозчик</span>
            <span>Цена</span>
            <span>Место</span>
            <span>Время</span>
          </div>
          {bets.map((bet) => (
            <article
              className={`bet-row ${bet.is_rejected ? 'bet-row--canceled' : ''}`}
              key={bet.id}
            >
              <div className="bet-carrier">
                <span className="bet-carrier__avatar">
                  {(bet.organization_name || 'П').slice(0, 1)}
                </span>
                <div>
                  <strong>{bet.organization_name || 'Перевозчик не указан'}</strong>
                  <small>ИНН {bet.organization_inn || '—'}</small>
                </div>
                {bet.is_win ? (
                  <span className="winner-label"><Crown size={14} /> Победитель</span>
                ) : null}
                {bet.is_rejected ? (
                  <span className="canceled-label"><Ban size={14} /> Отменена</span>
                ) : null}
              </div>
              <div className="bet-price">
                <strong>{formatMoney(bet.price_with_vat)}</strong>
                <span>{formatMoney(bet.price_no_vat)} без НДС</span>
              </div>
              <div className="bet-place">
                {bet.place === 1 ? <Trophy size={16} /> : null}
                <strong>{bet.place == null ? '—' : `#${bet.place}`}</strong>
              </div>
              <time>{formatDate(bet.created_at)}</time>
              {bet.cancel_reason ? (
                <p className="bet-row__reason">{bet.cancel_reason}</p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
