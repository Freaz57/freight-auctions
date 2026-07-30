export const auctionTypeLabels = {
  Request: 'Запрос предложений',
  Up: 'На повышение',
  Down: 'На понижение',
  FixPrice: 'Фиксированная цена',
  Unknown: 'Тип не определён'
} as const;

export const auctionStatusLabels = {
  Planning: 'Планируется',
  Auction: 'Идут торги',
  DeterminateWinner: 'Выбор победителя',
  WaitDeal: 'Ожидает сделки',
  InProgress: 'В работе',
  Finished: 'Завершён',
  Stopped: 'Остановлен',
  Canceled: 'Отменён',
  Unknown: 'Статус не определён'
} as const;

export const tradingStatusLabels = {
  NotParticipating: 'Не участвуете',
  Leading: 'Вы лидируете',
  Losing: 'Ваша ставка перебита',
  OnPending: 'На рассмотрении',
  Confirmed: 'Подтверждено',
  ChoosingWinner: 'Выбирают победителя',
  Winner: 'Вы победили',
  Accepted: 'Ставка принята',
  Unknown: 'Статус не определён'
} as const;

export const auctionStatusCodeMap = {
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

export const cities = [
  'Москва',
  'Санкт-Петербург',
  'Казань',
  'Екатеринбург',
  'Пермь',
  'Самара',
  'Новосибирск',
  'Омск',
  'Ростов-на-Дону',
  'Краснодар'
] as const;
