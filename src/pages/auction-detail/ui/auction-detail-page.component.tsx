import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';
import {
  ArrowLeft,
  ArrowRight,
  BadgeRussianRuble,
  Box,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  EyeOff,
  FileText,
  MapPin,
  Phone,
  Route,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { auctionDetailQueryOptions } from '@entities/auction/api/auction.queries';
import {
  auctionStatusLabels,
  auctionTypeLabels,
  tradingStatusLabels
} from '@entities/auction/model/auction-dictionaries';
import { BetsPanel } from '@entities/bet/ui/bets-panel.component';
import { formatDate, formatMoney, joinDefined } from '@shared/lib/format';

export function AuctionDetailPage() {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid' });
  const query = useQuery(auctionDetailQueryOptions(auctionUuid));

  if (query.isPending) {
    return (
      <div className="detail-page">
        <div className="detail-card detail-loading">
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--route" />
          <div className="skeleton skeleton--details" />
        </div>
      </div>
    );
  }

  if (query.isError) {
    return (
      <section className="state-panel">
        <h1>Аукцион не найден</h1>
        <p>Проверьте ссылку или вернитесь к общему списку.</p>
        <Link className="button button--dark" search={{ page: 1 }} to="/">К аукционам</Link>
      </section>
    );
  }

  const auction = query.data;
  const status = auction.trading.status ?? 'Unknown';
  const userStatus = auction.trading.status_mobile ?? 'Unknown';
  const type = auction.main.auc_type ?? 'Unknown';
  const hideContacts = auction.trading.hide_points_address_and_contacts ?? false;
  const hideHistory =
    auction.hide_bets_history ?? auction.trading.hide_bets_history ?? false;
  const loadPoint = auction.routes.find((point) => point.op_type === 'Loading');
  const cargoAtRoute = loadPoint?.cargo;
  const yourBet = auction.trading.your ?? {};
  const tradingPrice = auction.trading.price ?? {};
  const tradingSettings = auction.trading.settings ?? {};
  const hasBet = yourBet.bet ?? false;

  return (
    <div className="detail-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link search={{ page: 1 }} to="/">Аукционы</Link>
        <ChevronRight size={14} />
        <span>{auction.main.cargo_num ?? 'Без номера'}</span>
      </nav>

      <section className="detail-hero">
        <div>
          <Link className="back-link" search={{ page: 1 }} to="/">
            <ArrowLeft size={16} />
            Назад к списку
          </Link>
          <div className="detail-hero__badges">
            <span className={`status-badge status-badge--${status}`}>
              {auctionStatusLabels[status]}
            </span>
            <span className="type-badge">{auctionTypeLabels[type]}</span>
          </div>
          <h1>{auction.main.cargo_num ?? 'Аукцион без номера'}</h1>
          <p>
            Создан {formatDate(auction.main.created_at)} · ID {auction.main.id ?? '—'}
          </p>
        </div>
        <div className={`hero-user-status hero-user-status--${userStatus}`}>
          <span>Ваш статус</span>
          <strong>{tradingStatusLabels[userStatus]}</strong>
          <small>
            {hasBet && yourBet.last_bet
              ? `Последняя ставка ${formatMoney(yourBet.last_bet)}`
              : 'Ставки ещё нет'}
          </small>
        </div>
      </section>

      <div className="detail-layout">
        <div className="detail-content">
          <section className="detail-card">
            <div className="section-heading">
              <span className="section-heading__icon"><Route size={20} /></span>
              <div>
                <span className="eyebrow">Логистика</span>
                <h2>Маршрут</h2>
              </div>
            </div>
            <div className="route-timeline">
              {auction.routes.map((point, index) => (
                <article className="route-stop" key={`${point.row_num}-${index}`}>
                  <div className="route-stop__rail">
                    <span className={point.op_type === 'Loading' ? 'route-stop__dot--load' : ''}>
                      {index + 1}
                    </span>
                  </div>
                  <div className="route-stop__content">
                    <div className="route-stop__title">
                      <div>
                        <span>
                          {point.op_type === 'Loading' ? 'Погрузка' : 'Выгрузка'}
                        </span>
                        <h3>{point.location?.city_name ?? 'Город не указан'}</h3>
                      </div>
                      <time>{formatDate(point.start_date)}</time>
                    </div>
                    <p>
                      <MapPin size={15} />
                      {hideContacts
                        ? 'Точный адрес скрыт организатором'
                        : (point.location?.loading_address ?? 'Адрес не указан')}
                    </p>
                    {!hideContacts && point.contact?.name ? (
                      <p>
                        <Phone size={15} />
                        {point.contact.name} · {point.contact.phone}
                      </p>
                    ) : null}
                    {point.comment ? <small>{point.comment}</small> : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="detail-card">
            <div className="section-heading">
              <span className="section-heading__icon"><Box size={20} /></span>
              <div>
                <span className="eyebrow">Комплектация рейса</span>
                <h2>Груз и транспорт</h2>
              </div>
            </div>
            <div className="info-grid">
              <div className="info-tile info-tile--accent">
                <span>Груз</span>
                <strong>{cargoAtRoute?.name ?? 'Не указан'}</strong>
                <small>
                  {joinDefined([
                    cargoAtRoute?.weight ? `${Number(cargoAtRoute.weight)} т` : null,
                    cargoAtRoute?.volume ? `${Number(cargoAtRoute.volume)} м³` : null,
                    cargoAtRoute?.package_name
                  ])}
                </small>
              </div>
              <div className="info-tile">
                <span>Тип кузова</span>
                <strong>{auction.cargo.body_type ?? '—'}</strong>
                <small>{auction.cargo.truck_count ?? 1} автомобиль</small>
              </div>
              <div className="info-tile">
                <span>Требования к ТС</span>
                <strong>{auction.cargo.car?.type ?? 'Стандартные'}</strong>
                <small>
                  {joinDefined([
                    auction.cargo.car?.weight ? `до ${auction.cargo.car.weight} т` : null,
                    auction.cargo.car?.volume ? `${auction.cargo.car.volume} м³` : null
                  ])}
                </small>
              </div>
              <div className="info-tile">
                <span>Расстояние</span>
                <strong>{auction.cargo.distance ? `${auction.cargo.distance} км` : '—'}</strong>
                <small>
                  {auction.cargo.is_international
                    ? 'Международная перевозка'
                    : 'По России'}
                </small>
              </div>
            </div>
            <div className="requirements-row">
              {auction.cargo.loading_types?.side ? <span><Check /> Боковая загрузка</span> : null}
              {auction.cargo.loading_types?.rear ? <span><Check /> Задняя загрузка</span> : null}
              {auction.cargo.belts ? <span><Check /> Ремни: {auction.cargo.belts}</span> : null}
              {auction.cargo.temp_from != null ? (
                <span><Check /> Температура {auction.cargo.temp_from}…{auction.cargo.temp_to} °C</span>
              ) : null}
            </div>
          </section>

          <div className="detail-card-grid">
            <section className="detail-card">
              <div className="section-heading section-heading--compact">
                <span className="section-heading__icon"><Building2 size={19} /></span>
                <div><span className="eyebrow">Заказчик</span><h2>Организатор</h2></div>
              </div>
              <dl className="definition-list">
                <div><dt>Компания</dt><dd>{auction.organizer.organization_name ?? '—'}</dd></div>
                <div><dt>ИНН / КПП</dt><dd>{auction.organizer.organization_inn ?? '—'} / {auction.organizer.organization_kpp ?? '—'}</dd></div>
                <div>
                  <dt>Контакт</dt>
                  <dd>
                    {hideContacts ? (
                      <span className="muted-with-icon"><EyeOff size={14} /> Скрыт</span>
                    ) : (
                      auction.contacts[0]?.name ?? '—'
                    )}
                  </dd>
                </div>
                {!hideContacts && auction.contacts[0]?.phone ? (
                  <div><dt>Телефон</dt><dd>{auction.contacts[0].phone}</dd></div>
                ) : null}
              </dl>
            </section>

            <section className="detail-card">
              <div className="section-heading section-heading--compact">
                <span className="section-heading__icon"><FileText size={19} /></span>
                <div><span className="eyebrow">Расчёты</span><h2>Условия оплаты</h2></div>
              </div>
              <dl className="definition-list">
                <div><dt>Форма</dt><dd>{auction.payment.form ?? '—'}</dd></div>
                <div><dt>Отсрочка</dt><dd>{auction.payment.delay ?? 0} {auction.payment.delay_type === 'WorkDays' ? 'рабочих дней' : 'календарных дней'}</dd></div>
                <div><dt>Условие</dt><dd>{auction.payment.condition ?? '—'}</dd></div>
                <div><dt>Предоплата</dt><dd>{auction.payment.prepay ?? '0'}%</dd></div>
              </dl>
            </section>
          </div>

          <section className="detail-card">
            <div className="section-heading">
              <span className="section-heading__icon"><ShieldCheck size={20} /></span>
              <div><span className="eyebrow">Правила</span><h2>Параметры торгов</h2></div>
            </div>
            <div className="trading-parameters">
              <div><Clock3 /><span>Старт</span><strong>{formatDate(auction.trading.start_time)}</strong></div>
              <div><CalendarClock /><span>Завершение</span><strong>{formatDate(auction.trading.stop_time)}</strong></div>
              <div><BadgeRussianRuble /><span>Единица ставки</span><strong>{auction.trading.bid_measurement_type === 'PerKm' ? 'За километр' : 'За рейс'}</strong></div>
              <div><CircleDollarSign /><span>Продление после ставки</span><strong>{tradingSettings.prolong_after_bet ?? 0} минут</strong></div>
            </div>
            <div className="restriction-list">
              <span className={auction.trading.can_set_bet ? 'restriction--ok' : ''}>
                {auction.trading.can_set_bet ? <Check /> : <EyeOff />}
                {auction.trading.can_set_bet ? 'Ставка доступна' : 'Ставка недоступна'}
              </span>
              <span className={!hideHistory ? 'restriction--ok' : ''}>
                {!hideHistory ? <Check /> : <EyeOff />}
                {!hideHistory ? 'История открыта' : 'История скрыта'}
              </span>
              <span className={!hideContacts ? 'restriction--ok' : ''}>
                {!hideContacts ? <Check /> : <EyeOff />}
                {!hideContacts ? 'Контакты открыты' : 'Контакты скрыты'}
              </span>
              <span className={!auction.trading.no_view_cargo_price ? 'restriction--ok' : ''}>
                {!auction.trading.no_view_cargo_price ? <Check /> : <EyeOff />}
                {!auction.trading.no_view_cargo_price ? 'Цена груза открыта' : 'Цена груза скрыта'}
              </span>
            </div>
          </section>

          <BetsPanel auctionUuid={auctionUuid} hidden={hideHistory} />
        </div>

        <aside className="trading-card">
          <span className="eyebrow">Текущие условия</span>
          <div className="trading-card__price">
            <span>Текущая цена</span>
            <strong>{formatMoney(tradingPrice.current)}</strong>
            <small>
              {formatMoney(tradingPrice.current_no_vat)} без НДС
            </small>
          </div>
          <div className="trading-card__available">
            <span>Доступная ставка</span>
            <strong>{formatMoney(tradingPrice.available)}</strong>
          </div>
          <dl>
            <div><dt>Цена за км</dt><dd>{formatMoney(tradingPrice.price_per_km)}</dd></div>
            <div><dt>Шаг</dt><dd>{formatMoney(tradingPrice.step)}</dd></div>
            <div><dt>Минимум</dt><dd>{formatMoney(tradingPrice.min)}</dd></div>
            <div><dt>Максимум</dt><dd>{formatMoney(tradingPrice.max)}</dd></div>
          </dl>
          {auction.trading.can_set_bet ? (
            <Link
              className="button button--accent button--full"
              params={{ auctionUuid }}
              to="/auctions/$auctionUuid/bet"
            >
              {hasBet ? 'Изменить ставку' : 'Сделать ставку'}
              <ArrowRight size={18} />
            </Link>
          ) : (
            <button className="button button--disabled button--full" disabled type="button">
              Ставки недоступны
            </button>
          )}
          <a className="text-link" href="#bets">
            Смотреть историю ставок
          </a>
        </aside>
      </div>
    </div>
  );
}
