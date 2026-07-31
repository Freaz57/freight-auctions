# CargoFlow Auctions

SPA для работы с грузовыми аукционами по предоставленной OpenAPI-схеме. Проект реализован на React + TypeScript + Vite, с TanStack Router, TanStack Query, React Hook Form, Zod, MSW и Zustand.

## Запуск

Требуется Node.js 20.19+.

```bash
npm install
npm run dev
```

Vite выведет локальный адрес, обычно `http://localhost:5173`.

Другие команды:

```bash
npm run generate:api  # пересобрать TS-типы из OpenAPI
npm test              # unit-тесты
npm run build         # typecheck + production build
npm run preview       # просмотр production build
```

## Маршруты

- `/` — список аукционов, пагинация и фильтры в URL;
- `/auctions/:auctionUuid` — детальная карточка и история ставок;
- `/auctions/:auctionUuid/bet` — форма создания или изменения ставки, доступная по прямой ссылке.

## Архитектура

Используется Feature-Sliced Design:

```text
src/
├── app/       # инициализация, роутер, глобальные стили
├── pages/     # композиция страниц
├── widgets/   # крупные блоки страниц
├── features/  # фильтрация и установка ставки
├── entities/  # auction, bet: API, ViewModel, UI
└── shared/    # OpenAPI-типы, client, MSW, UI-kit, Zustand store
```

Все файлы, объявляющие React-компоненты, имеют суффикс `.component.tsx`.
Локальные интерфейсы, props и типы состояния вынесены из реализации в
соседние `*.types.ts` файлы внутри соответствующих FSD-слайсов.
Внешние зависимости подключаются через публичные `index.ts` слайсов и
сегментов; внутренние пути `api`, `model` и `ui` за их пределами не
импортируются напрямую.

OpenAPI-файл хранится в `openapi/openapi.auctions.v0.json`. `openapi-typescript` генерирует `src/shared/api/schema.ts`; прикладной код импортирует DTO только из этой схемы. `apiRequest` отдельно обрабатывает `application/problem+json` и пустой успешный ответ POST.

TanStack Query владеет server state. Zustand используется точечно для client UI-state: мобильная панель фильтров и очередь toast-уведомлений. Фильтры проходят Zod-валидацию и синхронизированы с URL.

OpenAPI списка не содержит `trading.price.step`, хотя шаг требуется показывать
в карточке по условиям задания. Поэтому карточка получает шаг типизированным
detail-запросом. TanStack Query объединяет одинаковые запросы и сохраняет detail
в кэше, который повторно используется при переходе на страницу аукциона.

## Stateful MSW

MSW перехватывает все четыре операции из схемы:

- `POST /api/v1/auctions/list`;
- `GET /api/v1/auctions/:auctionUuid`;
- `GET /api/v1/auctions/:auctionUuid/bets`;
- `POST /api/v1/auctions/:auctionUuid/bets`.

После POST обновляются текущая/доступная цена, статус пользователя, его ставка, карточка в списке и история ставок. Некорректная цена возвращает OpenAPI-совместимый ответ 422 с `errors[]`.

Для быстрой ручной проверки edge states:

- введите `ERROR` в номер заявки — MSW вернёт 503 и появится error state;
- введите несуществующий номер — появится empty state;
- аукцион `CF-260802-0821` демонстрирует скрытую историю ставок;
- `CF-260804-1590` демонстрирует скрытые адреса и контакты;
- `CF-260806-5134` демонстрирует `no_view_cargo_price`;
- открытые аукционы позволяют пройти полный mutation-сценарий.

## Что проверено

- безопасный parsing некорректных search params;
- преобразование URL-фильтров в `AuctionListRequest`;
- ViewModel карточки при полных и частичных DTO;
- явный признак собственной ставки и шаг ставки в карточке списка;
- min/max/step/positive validation ставки;
- invalidation `list/detail/bets` после mutation;
- skeleton, empty, error, hidden-history и disabled states;
- production typecheck/build;
- desktop и mobile layouts;
- прямое открытие detail и bet URL.

Ограничение моков: состояние хранится в памяти service worker и сбрасывается после полного перезапуска страницы. Авторизация и реальный backend не входят в тестовое задание.
