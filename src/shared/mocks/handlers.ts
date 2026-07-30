import { delay, http, HttpResponse } from 'msw';
import type {
  AuctionListItem,
  AuctionListRequest,
  SetBetRequest,
  ValidationProblem
} from '@shared/api/types';
import { auctionBets, auctionDetails, auctionItems } from './database';

const API = '/api/v1';
const auctionStatusCodeMap = {
  Planning: 1,
  Auction: 2,
  DeterminateWinner: 3,
  WaitDeal: 4,
  InProgress: 5,
  Finished: 6,
  Stopped: 7,
  Canceled: 8,
  Unknown: 0
} as const;

function validationProblem(
  message: string,
  field = 'price',
  code = 'invalid_value'
): ValidationProblem {
  return {
    code: 'validation_failed',
    title: 'Ошибка валидации',
    message: 'Запрос содержит некорректные поля.',
    trace_id: 'mock-trace-validation',
    errors: [{ field, message, code }]
  };
}

function getPrice(item: AuctionListItem) {
  return item.trading?.price?.current ?? 0;
}

function matchesFilters(item: AuctionListItem, filters: AuctionListRequest) {
  const cargoNumber = item.main?.cargo_num?.toLowerCase() ?? '';
  const loadDate = item.route?.load?.date
    ? new Date(item.route.load.date).getTime()
    : 0;

  if (
    filters.cargo_num &&
    !cargoNumber.includes(filters.cargo_num.toLowerCase())
  ) {
    return false;
  }
  if (
    filters.status?.length &&
    !filters.status.includes(item.trading?.status_mobile ?? 'Unknown')
  ) {
    return false;
  }
  if (
    filters.statuses?.length &&
    !filters.statuses.includes(
      auctionStatusCodeMap[item.trading?.status ?? 'Unknown']
    )
  ) {
    return false;
  }
  if (
    filters.auc_type?.length &&
    !filters.auc_type.includes(
      item.main?.auc_type === 'Unknown' ? 'Request' : (item.main?.auc_type ?? 'Request')
    )
  ) {
    return false;
  }
  if (
    filters.load_city &&
    item.route?.load?.city !== filters.load_city
  ) {
    return false;
  }
  if (
    filters.unload_city &&
    item.route?.unload?.city !== filters.unload_city
  ) {
    return false;
  }
  if (
    filters.load_date_from &&
    loadDate < new Date(filters.load_date_from).getTime()
  ) {
    return false;
  }
  if (
    filters.load_date_to &&
    loadDate > new Date(filters.load_date_to).getTime()
  ) {
    return false;
  }
  if (
    filters.is_available !== undefined &&
    item.trading?.is_available !== filters.is_available
  ) {
    return false;
  }
  if (
    filters.is_bidder !== undefined &&
    item.trading?.is_bidder !== filters.is_bidder
  ) {
    return false;
  }
  if (
    filters.current_price_from != null &&
    getPrice(item) < filters.current_price_from
  ) {
    return false;
  }
  if (
    filters.current_price_to != null &&
    getPrice(item) > filters.current_price_to
  ) {
    return false;
  }
  return true;
}

export const handlers = [
  http.post(`${API}/auctions/list`, async ({ request }) => {
    await delay(420);
    const body = (await request.json().catch(() => ({}))) as AuctionListRequest;

    if (body.cargo_num?.toUpperCase() === 'ERROR') {
      return HttpResponse.json(
        {
          code: 'upstream_unavailable',
          title: 'Сервис временно недоступен',
          message: 'Не удалось получить аукционы. Повторите запрос.',
          trace_id: 'mock-trace-503'
        },
        { status: 503, headers: { 'Content-Type': 'application/problem+json' } }
      );
    }

    const page = Math.max(1, body.page ?? 1);
    const perPage = Math.min(100, Math.max(1, body.per_page ?? 20));
    const filtered = auctionItems.filter((item) => matchesFilters(item, body));
    const start = (page - 1) * perPage;
    const data = filtered.slice(start, start + perPage);

    return HttpResponse.json({
      data,
      meta: {
        current_page: page,
        from: data.length ? start + 1 : 0,
        last_page: Math.max(1, Math.ceil(filtered.length / perPage)),
        per_page: perPage,
        to: start + data.length,
        total: filtered.length
      }
    });
  }),

  http.get(`${API}/auctions/:auctionUuid`, async ({ params }) => {
    await delay(260);
    const auction = auctionDetails.get(String(params.auctionUuid));

    if (!auction) {
      return HttpResponse.json(
        {
          code: 'resource_not_found',
          title: 'Аукцион не найден',
          message: 'Проверьте ссылку или вернитесь к списку.',
          trace_id: 'mock-trace-404'
        },
        { status: 404, headers: { 'Content-Type': 'application/problem+json' } }
      );
    }

    return HttpResponse.json(auction);
  }),

  http.get(`${API}/auctions/:auctionUuid/bets`, async ({ params, request }) => {
    await delay(320);
    const auctionUuid = String(params.auctionUuid);
    const bets = auctionBets.get(auctionUuid);

    if (!bets) {
      return HttpResponse.json(
        {
          code: 'resource_not_found',
          title: 'Аукцион не найден',
          message: 'История ставок для этого аукциона недоступна.',
          trace_id: 'mock-trace-404'
        },
        { status: 404, headers: { 'Content-Type': 'application/problem+json' } }
      );
    }

    const includeCanceled =
      new URL(request.url).searchParams.get('all') !== 'false';

    return HttpResponse.json({
      bets: includeCanceled ? bets : bets.filter((bet) => !bet.is_rejected)
    });
  }),

  http.post(`${API}/auctions/:auctionUuid/bets`, async ({ params, request }) => {
    await delay(600);
    const auctionUuid = String(params.auctionUuid);
    const detail = auctionDetails.get(auctionUuid);
    const listItem = auctionItems.find(
      (item) => item.main?.order_uid === auctionUuid
    );

    if (!detail || !listItem) {
      return HttpResponse.json(
        {
          code: 'resource_not_found',
          title: 'Аукцион не найден',
          message: 'Нельзя установить ставку для неизвестного аукциона.',
          trace_id: 'mock-trace-404'
        },
        { status: 404, headers: { 'Content-Type': 'application/problem+json' } }
      );
    }

    const body = (await request.json().catch(() => ({}))) as Partial<SetBetRequest>;
    const price = body.price;
    const limits = detail.trading.price;
    const yourBet = detail.trading.your;

    if (!limits || !yourBet) {
      return HttpResponse.json(
        {
          code: 'upstream_contract_error',
          title: 'Данные торгов неполны',
          message: 'В ответе отсутствуют параметры цены или своей ставки.',
          trace_id: 'mock-trace-contract'
        },
        { status: 503, headers: { 'Content-Type': 'application/problem+json' } }
      );
    }

    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
      return HttpResponse.json(validationProblem('Цена должна быть больше 0.'), {
        status: 422,
        headers: { 'Content-Type': 'application/problem+json' }
      });
    }
    if (!detail.trading.can_set_bet) {
      return HttpResponse.json(
        validationProblem('Торги не принимают новые ставки.', 'price', 'bet_closed'),
        {
          status: 422,
          headers: { 'Content-Type': 'application/problem+json' }
        }
      );
    }
    if (limits.min != null && price < limits.min) {
      return HttpResponse.json(
        validationProblem(
          `Минимальная ставка — ${limits.min} ₽.`,
          'price',
          'min_value'
        ),
        {
          status: 422,
          headers: { 'Content-Type': 'application/problem+json' }
        }
      );
    }
    if (limits.max != null && price > limits.max) {
      return HttpResponse.json(
        validationProblem(
          `Максимальная ставка — ${limits.max} ₽.`,
          'price',
          'max_value'
        ),
        {
          status: 422,
          headers: { 'Content-Type': 'application/problem+json' }
        }
      );
    }
    if (limits.step) {
      const base = limits.min ?? 0;
      const steps = (price - base) / limits.step;
      if (Math.abs(steps - Math.round(steps)) >= 1e-7) {
        return HttpResponse.json(
          validationProblem(
            `Цена должна учитывать шаг ${limits.step} ₽.`,
            'price',
            'invalid_step'
          ),
          {
            status: 422,
            headers: { 'Content-Type': 'application/problem+json' }
          }
        );
      }
    }

    limits.current = price;
    limits.current_no_vat = Number((price / 1.22).toFixed(2));
    limits.price_per_km = detail.cargo.distance
      ? Number((price / detail.cargo.distance).toFixed(2))
      : 0;
    limits.available =
      detail.main.auc_type === 'Up'
        ? price + (limits.step ?? 0)
        : price - (limits.step ?? 0);
    limits.available_no_vat =
      limits.available == null
        ? null
        : Number((limits.available / 1.22).toFixed(2));
    detail.trading.status_mobile = 'Leading';
    detail.trading.is_bidder = true;
    yourBet.bet = true;
    yourBet.last_bet = price;
    yourBet.last_bet_with_vat = price;

    if (listItem.trading) {
      listItem.trading.status_mobile = 'Leading';
      listItem.trading.is_bidder = true;
      if (listItem.trading.price) {
        listItem.trading.price.current = price;
        listItem.trading.price.current_no_vat = Number((price / 1.22).toFixed(2));
      }
      if (listItem.trading.your) {
        listItem.trading.your.bet = true;
        listItem.trading.your.last_bet = price;
      }
    }
    if (listItem.main && detail.cargo.distance) {
      listItem.main.price_per_km = Number(
        (price / detail.cargo.distance).toFixed(2)
      );
    }

    const bets = auctionBets.get(auctionUuid) ?? [];
    bets.forEach((bet) => {
      if (bet.place != null) bet.place += 1;
    });
    bets.unshift({
      id: Date.now(),
      created_at: new Date().toISOString(),
      auction_id: detail.main.id ?? 0,
      subscriber_id: 13,
      contact_name: 'Алексей Волков',
      contact_phone: '+7 900 444-10-10',
      price_with_vat: price,
      price_no_vat: Number((price / 1.22).toFixed(2)),
      organization_id: 14,
      organization_inn: '9616244307',
      organization_name: 'ООО «Транс Логистика»',
      transporter_comment: null,
      is_rejected: false,
      is_counter: false,
      place: 1,
      is_win: false,
      run_number: 0,
      cancel_reason: '',
      price_info: {
        price_with_vat: price,
        price_no_vat: Number((price / 1.22).toFixed(2)),
        payment_type: 'Безналичная с НДС',
        vat_rate: '22'
      }
    });
    auctionBets.set(auctionUuid, bets);

    return new HttpResponse(null, { status: 200 });
  })
];
