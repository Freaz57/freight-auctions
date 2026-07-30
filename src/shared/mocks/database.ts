import type {
  AuctionDetail,
  AuctionListItem,
  BetItem
} from '@shared/api/types';
import type { SeedAuction } from './mock.types';

const seeds: SeedAuction[] = [
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1001',
    cargoNumber: 'CF-260801-1042',
    type: 'Down',
    status: 'Auction',
    userStatus: 'Leading',
    loadCity: 'Москва',
    unloadCity: 'Казань',
    loadAddress: 'ул. Рябиновая, 44',
    unloadAddress: 'Горьковское шоссе, 53',
    loadDate: '2026-08-01T08:00:00+03:00',
    unloadDate: '2026-08-02T15:00:00+03:00',
    cargoName: 'Молочная продукция',
    weight: 18,
    volume: 76,
    bodyType: 'рефрижератор',
    distance: 824,
    currentPrice: 142000,
    canSetBet: true,
    hasBet: true,
    organizer: 'СеверТорг'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1002',
    cargoNumber: 'CF-260803-2177',
    type: 'Request',
    status: 'Auction',
    userStatus: 'NotParticipating',
    loadCity: 'Санкт-Петербург',
    unloadCity: 'Екатеринбург',
    loadAddress: 'Московское шоссе, 13',
    unloadAddress: 'ул. Монтажников, 24',
    loadDate: '2026-08-03T10:00:00+03:00',
    unloadDate: '2026-08-05T18:00:00+05:00',
    cargoName: 'Бытовая техника',
    weight: 12.5,
    volume: 68,
    bodyType: 'тентованный',
    distance: 1785,
    currentPrice: 265000,
    canSetBet: true,
    hasBet: false,
    organizer: 'Урал Ритейл'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1003',
    cargoNumber: 'CF-260802-0821',
    type: 'FixPrice',
    status: 'Planning',
    userStatus: 'NotParticipating',
    loadCity: 'Пермь',
    unloadCity: 'Москва',
    loadAddress: 'ул. Промышленная, 7',
    unloadAddress: 'Каширское шоссе, 19',
    loadDate: '2026-08-04T09:00:00+05:00',
    unloadDate: '2026-08-06T12:00:00+03:00',
    cargoName: 'Бумага в рулонах',
    weight: 20,
    volume: 48,
    bodyType: 'шторный',
    distance: 1435,
    currentPrice: 198000,
    canSetBet: false,
    hasBet: false,
    organizer: 'ПромБумага',
    hideHistory: true
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1004',
    cargoNumber: 'CF-260731-4409',
    type: 'Up',
    status: 'DeterminateWinner',
    userStatus: 'Winner',
    loadCity: 'Новосибирск',
    unloadCity: 'Омск',
    loadAddress: 'Северный проезд, 11',
    unloadAddress: 'ул. 22 Партсъезда, 98',
    loadDate: '2026-08-01T11:00:00+07:00',
    unloadDate: '2026-08-02T09:00:00+06:00',
    cargoName: 'Металлопрокат',
    weight: 19.8,
    volume: 31,
    bodyType: 'бортовой',
    distance: 644,
    currentPrice: 118000,
    canSetBet: false,
    hasBet: true,
    organizer: 'СибМеталл'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1005',
    cargoNumber: 'CF-260805-3015',
    type: 'Down',
    status: 'Auction',
    userStatus: 'Losing',
    loadCity: 'Казань',
    unloadCity: 'Самара',
    loadAddress: 'Тихорецкая, 2',
    unloadAddress: 'Заводское шоссе, 14',
    loadDate: '2026-08-05T07:30:00+03:00',
    unloadDate: '2026-08-05T17:00:00+04:00',
    cargoName: 'Напитки на паллетах',
    weight: 17.2,
    volume: 59,
    bodyType: 'изотермический',
    distance: 358,
    currentPrice: 79000,
    canSetBet: true,
    hasBet: true,
    organizer: 'Волга Снаб'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1006',
    cargoNumber: 'CF-260804-1590',
    type: 'Request',
    status: 'Auction',
    userStatus: 'NotParticipating',
    loadCity: 'Воронеж',
    unloadCity: 'Ростов-на-Дону',
    loadAddress: 'ул. Землячки, 21',
    unloadAddress: 'Аксайский проспект, 5',
    loadDate: '2026-08-04T12:00:00+03:00',
    unloadDate: '2026-08-05T10:00:00+03:00',
    cargoName: 'Кондитерские изделия',
    weight: 9.4,
    volume: 54,
    bodyType: 'рефрижератор',
    distance: 564,
    currentPrice: 97000,
    canSetBet: true,
    hasBet: false,
    organizer: 'ДонМаркет',
    hideContacts: true
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1007',
    cargoNumber: 'CF-260806-5134',
    type: 'FixPrice',
    status: 'Auction',
    userStatus: 'NotParticipating',
    loadCity: 'Тула',
    unloadCity: 'Москва',
    loadAddress: 'Новомосковское шоссе, 56',
    unloadAddress: 'ул. Подольских Курсантов, 26',
    loadDate: '2026-08-06T06:00:00+03:00',
    unloadDate: '2026-08-06T16:00:00+03:00',
    cargoName: 'Строительные смеси',
    weight: 20,
    volume: 36,
    bodyType: 'тентованный',
    distance: 189,
    currentPrice: 45000,
    canSetBet: true,
    hasBet: false,
    organizer: 'СтройРесурс',
    hideCargoPrice: true
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1008',
    cargoNumber: 'CF-260729-6108',
    type: 'Down',
    status: 'Finished',
    userStatus: 'Confirmed',
    loadCity: 'Уфа',
    unloadCity: 'Челябинск',
    loadAddress: 'Индустриальное шоссе, 118',
    unloadAddress: 'Троицкий тракт, 46',
    loadDate: '2026-07-30T08:00:00+05:00',
    unloadDate: '2026-07-31T08:00:00+05:00',
    cargoName: 'Полимерное сырьё',
    weight: 18.6,
    volume: 42,
    bodyType: 'тентованный',
    distance: 422,
    currentPrice: 76000,
    canSetBet: false,
    hasBet: true,
    organizer: 'БашПолимер'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1009',
    cargoNumber: 'CF-260807-7720',
    type: 'Up',
    status: 'Planning',
    userStatus: 'NotParticipating',
    loadCity: 'Саратов',
    unloadCity: 'Волгоград',
    loadAddress: 'Песчано-Умётский тракт, 10',
    unloadAddress: 'Авиаторов шоссе, 8',
    loadDate: '2026-08-07T14:00:00+04:00',
    unloadDate: '2026-08-08T12:00:00+03:00',
    cargoName: 'Сельхозоборудование',
    weight: 14,
    volume: 66,
    bodyType: 'низкорамный',
    distance: 378,
    currentPrice: 105000,
    canSetBet: false,
    hasBet: false,
    organizer: 'АгроМаш'
  },
  {
    uuid: '5fda2ab1-3bb7-4ac5-9dd9-3a12d3ae1010',
    cargoNumber: 'CF-260808-9003',
    type: 'Request',
    status: 'Auction',
    userStatus: 'NotParticipating',
    loadCity: 'Краснодар',
    unloadCity: 'Сочи',
    loadAddress: 'ул. Уральская, 214',
    unloadAddress: 'Транспортная, 28',
    loadDate: '2026-08-08T05:30:00+03:00',
    unloadDate: '2026-08-08T17:30:00+03:00',
    cargoName: 'Овощи и фрукты',
    weight: 16,
    volume: 61,
    bodyType: 'рефрижератор',
    distance: 289,
    currentPrice: 84000,
    canSetBet: true,
    hasBet: false,
    organizer: 'ЮгФрут'
  }
];

function makeListItem(seed: SeedAuction, index: number): AuctionListItem {
  return {
    main: {
      id: 1200 + index,
      cargo_num: seed.cargoNumber,
      cargo_date: seed.loadDate,
      auc_type: seed.type,
      order_uid: seed.uuid,
      created_at: '2026-07-29T10:30:00+03:00',
      priority_sort: 0,
      is_assembly: false,
      price_per_km: Math.round(seed.currentPrice / seed.distance)
    },
    organizer: {
      subscriber_id: 98 + index,
      organization_id: 340 + index,
      organization_name: seed.organizer,
      organization_inn: `7703769${String(100 + index)}`,
      organization_kpp: '770301001',
      is_hide_organization: false
    },
    route: {
      load: {
        city: seed.loadCity,
        address: seed.loadAddress,
        date: seed.loadDate,
        city_gc_id: 100 + index,
        points_count: 1
      },
      unload: {
        city: seed.unloadCity,
        address: seed.unloadAddress,
        date: seed.unloadDate,
        city_gc_id: 200 + index,
        points_count: 1
      }
    },
    cargo: {
      name: seed.cargoName,
      weight: seed.weight,
      volume: seed.volume,
      body_type: seed.bodyType,
      truck_count: 1,
      is_cargo: true,
      is_international: false,
      containered: false,
      loading_types: { side: true, top: false, rear: true, full: false },
      docs: { tir: false, cmr: false, t1: false, med: false },
      car: {
        type: 'Седельный тягач',
        weight: 20,
        volume: 82,
        width: 2.45,
        length: 13.6,
        height: 2.7
      }
    },
    trading: {
      status: seed.status,
      status_mobile: seed.userStatus,
      start_time: '2026-07-30T10:00:00+03:00',
      stop_time: '2026-08-01T18:00:00+03:00',
      bid_measurement_type: 'PerRoute',
      can_set_bet: seed.canSetBet,
      allow_counter_bets: true,
      hide_points_address_and_contacts: Boolean(seed.hideContacts),
      direction: seed.type === 'Up' ? 'up' : 'down',
      comment: 'Бережная перевозка, строгое соблюдение временного окна.',
      is_bidder: seed.hasBet,
      is_available: seed.canSetBet,
      is_accredited: true,
      is_favorite: index % 3 === 0,
      price: {
        start: Math.round(seed.currentPrice * 1.12),
        current: seed.currentPrice,
        current_no_vat: Math.round(seed.currentPrice / 1.22)
      },
      your: {
        bet: seed.hasBet,
        last_bet: seed.hasBet ? seed.currentPrice : null
      },
      red_bet_with_vat: seed.userStatus === 'Losing',
      red_bet_no_vat: false,
      is_last_bet_with_vat: seed.hasBet
    },
    payment: {
      form: 'Безналичная с НДС',
      currency_code: '643',
      consignor: seed.organizer,
      consignee: 'Получатель по заявке'
    }
  };
}

function makeDetail(seed: SeedAuction, index: number): AuctionDetail {
  const listItem = auctionItems[index]!;
  const min = Math.floor(seed.currentPrice * 0.75 / 1000) * 1000;
  const max = Math.ceil(seed.currentPrice * 1.25 / 1000) * 1000;

  return {
    main: {
      id: listItem.main?.id,
      cargo_num: seed.cargoNumber,
      cargo_date: seed.loadDate,
      order_uid: seed.uuid,
      auc_type: seed.type,
      created_at: listItem.main?.created_at
    },
    organizer: {
      subscriber_id: listItem.organizer?.subscriber_id,
      subscriber_code: `CF-${98 + index}`,
      infobase_code: 'RU_Cargo_01',
      organization_name: seed.organizer,
      organization_inn: listItem.organizer?.organization_inn,
      organization_kpp: listItem.organizer?.organization_kpp,
      organization_id: listItem.organizer?.organization_id
    },
    contacts: [
      {
        name: 'Анна Соколова',
        phone: '+7 900 555-12-34',
        work_phone: null,
        uid: `6fda2ab1-3bb7-4ac5-9dd9-3a12d3ae${String(2000 + index)}`,
        email: 'logistics@example.ru'
      }
    ],
    cargo: {
      price: seed.hideCargoPrice ? '0' : String(seed.currentPrice * 4),
      currency: 643,
      is_international: false,
      distance: seed.distance,
      truck_count: 1,
      body_type: seed.bodyType,
      temp_from: seed.bodyType === 'рефрижератор' ? 2 : null,
      temp_to: seed.bodyType === 'рефрижератор' ? 6 : null,
      conics: null,
      belts: 8,
      adr: null,
      coupling: false,
      air_pass: false,
      low_loader: seed.bodyType === 'низкорамный',
      additional_load: false,
      containered: false,
      container_type: null,
      container_size: null,
      loading_types: { side: true, top: false, rear: true, full: false },
      docs: { tir: false, cmr: false, t1: false, med: false },
      car: {
        type: 'Седельный тягач',
        weight: 20,
        volume: 82,
        width: 2.45,
        length: 13.6,
        height: 2.7
      }
    },
    trading: {
      status: seed.status,
      status_mobile: seed.userStatus,
      start_time: '2026-07-30T10:00:00+03:00',
      stop_time: '2026-08-01T18:00:00+03:00',
      bid_measurement_type: 'PerRoute',
      can_set_bet: seed.canSetBet,
      allow_counter_bets: true,
      hide_bets_history: Boolean(seed.hideHistory),
      hide_places: false,
      no_view_cargo_price: Boolean(seed.hideCargoPrice),
      hide_points_address_and_contacts: Boolean(seed.hideContacts),
      is_bidder: seed.hasBet,
      is_favorite: index % 3 === 0,
      is_last_bet_with_vat: seed.hasBet,
      red_bet_with_vat: seed.userStatus === 'Losing',
      red_bet_no_vat: false,
      send_deal_before_load: false,
      chat_id: null,
      price: {
        start: Math.round(seed.currentPrice * 1.12),
        start_no_vat: Math.round(seed.currentPrice * 1.12 / 1.22),
        current: seed.currentPrice,
        current_no_vat: Math.round(seed.currentPrice / 1.22),
        available:
          seed.type === 'Up'
            ? seed.currentPrice + 1000
            : seed.currentPrice - 1000,
        available_no_vat: Math.round(
          (seed.type === 'Up'
            ? seed.currentPrice + 1000
            : seed.currentPrice - 1000) / 1.22
        ),
        min,
        min_no_vat: Math.round(min / 1.22),
        max,
        max_no_vat: Math.round(max / 1.22),
        step: 1000,
        step_no_vat: 820,
        price_per_km: Number((seed.currentPrice / seed.distance).toFixed(2))
      },
      your: {
        bet: seed.hasBet,
        last_bet: seed.hasBet ? seed.currentPrice : null,
        last_bet_with_vat: seed.hasBet ? seed.currentPrice : null,
        win: seed.userStatus === 'Winner'
      },
      settings: {
        prolong_after_bet: 10,
        winner_confirm: 1,
        winner_counter_mode: null,
        transmission_time_in: 24,
        coefficient: 10
      }
    },
    payment: {
      condition: 'По оригиналам транспортных накладных',
      condition_predefined: 'ПоОригиналамНакладных',
      form: 'Безналичная с НДС',
      delay: 20,
      delay_type: 'WorkDays',
      currency_code: '643',
      prepay: '0'
    },
    assembly: { num: null, date: null },
    routes: [
      {
        row_num: 1,
        op_type: 'Loading',
        start_date: seed.loadDate,
        end_date: seed.loadDate,
        comment: 'Прибыть за 30 минут до окна',
        contractor: seed.organizer,
        contractor_inn: listItem.organizer?.organization_inn ?? '',
        location: {
          city_name: seed.loadCity,
          city_full_name: `${seed.loadCity}, Россия`,
          city_gc_id: 100 + index,
          loading_address: seed.loadAddress,
          lon: 37.6176,
          lat: 55.7558
        },
        cargo: {
          name: seed.cargoName,
          package_name: 'Паллеты',
          weight: seed.weight.toFixed(3),
          volume: seed.volume.toFixed(3),
          length: '0',
          width: '0',
          height: '0',
          oversized: false,
          package_amount: 24
        },
        contact: {
          name: seed.hideContacts ? '' : 'Анна Соколова',
          phone: seed.hideContacts ? '' : '+7 900 555-12-34'
        }
      },
      {
        row_num: 2,
        op_type: 'Unloading',
        start_date: seed.unloadDate,
        end_date: seed.unloadDate,
        comment: null,
        contractor: 'Получатель по заявке',
        contractor_inn: '',
        location: {
          city_name: seed.unloadCity,
          city_full_name: `${seed.unloadCity}, Россия`,
          city_gc_id: 200 + index,
          loading_address: seed.unloadAddress,
          lon: 49.1064,
          lat: 55.7961
        },
        cargo: {
          name: seed.cargoName,
          package_name: 'Паллеты',
          weight: seed.weight.toFixed(3),
          volume: seed.volume.toFixed(3),
          length: '0',
          width: '0',
          height: '0',
          oversized: false,
          package_amount: 24
        },
        contact: {
          name: seed.hideContacts ? '' : 'Склад приёмки',
          phone: seed.hideContacts ? '' : '+7 900 555-98-76'
        }
      }
    ],
    admitted_organizations: [
      {
        id: 14,
        inn: '9616244307',
        is_main: true,
        name: 'ООО «Транс Логистика»',
        full_name: 'Общество с ограниченной ответственностью «Транс Логистика»',
        site: null,
        subscriber_id: 13,
        subscriber_code: '54321',
        subscriber_role: null,
        infobase_code: 'RU_Cargo_01',
        infobase_address: null,
        nalog_key: null,
        hide_me: false,
        current_vat_rate: '22'
      }
    ],
    hide_bets_history: Boolean(seed.hideHistory)
  };
}

function makeBets(seed: SeedAuction, index: number): BetItem[] {
  if (index === 6 || seed.hideHistory) return [];

  const count = seed.hasBet ? 3 : index % 2 === 0 ? 0 : 2;
  return Array.from({ length: count }, (_, betIndex) => {
    const price = seed.currentPrice + betIndex * 2000;
    return {
      id: index * 100 + betIndex + 1,
      created_at: `2026-07-30T1${betIndex}:0${betIndex}:00+03:00`,
      auction_id: 1200 + index,
      subscriber_id: betIndex === 0 && seed.hasBet ? 13 : 60 + betIndex,
      contact_name: betIndex === 0 && seed.hasBet ? 'Алексей Волков' : 'Диспетчер',
      contact_phone: '',
      price_with_vat: price,
      price_no_vat: Number((price / 1.22).toFixed(2)),
      organization_id: betIndex === 0 && seed.hasBet ? 14 : 80 + betIndex,
      organization_inn: betIndex === 0 && seed.hasBet ? '9616244307' : `77030000${betIndex}`,
      organization_name:
        betIndex === 0 && seed.hasBet
          ? 'ООО «Транс Логистика»'
          : `Перевозчик ${betIndex + 1}`,
      transporter_comment: null,
      is_rejected: betIndex === count - 1 && index === 4,
      is_counter: false,
      place: betIndex + 1,
      is_win: seed.userStatus === 'Winner' && betIndex === 0,
      run_number: 0,
      cancel_reason:
        betIndex === count - 1 && index === 4
          ? 'Ставка отозвана перевозчиком'
          : '',
      price_info: {
        price_with_vat: price,
        price_no_vat: Number((price / 1.22).toFixed(2)),
        payment_type: 'Безналичная с НДС',
        vat_rate: '22'
      }
    };
  });
}

export const auctionItems = seeds.map(makeListItem);
export const auctionDetails = new Map<string, AuctionDetail>();
export const auctionBets = new Map<string, BetItem[]>();

seeds.forEach((seed, index) => {
  auctionDetails.set(seed.uuid, makeDetail(seed, index));
  auctionBets.set(seed.uuid, makeBets(seed, index));
});
