# Агент дня: рецепт добавления агента (одна запись данных)

Решение владельца 2026-12-01: каждый день на сайте появляется один новый тип агента (рынок Центральной Азии, Россию
рынком не называем). Первый: `reputation` («Отзывы и репутация», 2026-12-01).

Агент дня это ОДНА запись, остальное читается из неё: страница, карточка в каталоге `/ai-team#agents`, карточка «Новый»
на главной, sitemap, `llms.txt`, `/agents.json`, поле цены в Пульте и `/api/prices`.

## Что сделать (до часа)

1. `src/content/agent-days.ts`: добавить объект в массив `dayAgents`. Поля:
   - `id` (slug, латиница, он же URL `/ai-team/agent/<id>` и источник лида `agent-<id>`), `launch` (YYYY-MM-DD),
     `dept` (один из `aiTeamIds`), `trust` (`propose` | `auto` | `both`).
   - `copy.ru` и `copy.en` одной формы: `name`, `headline`, `promise`, `result`, `metaTitle`, `metaDescription`
     (до 200 знаков, без цены), `niches[]` (3 и больше), `pains[]` (ровно 3: `pain` и `fix`), `does[]` (4 и больше),
     `demo` (`title`, `lead`, `example`, `replay`, `steps[]`: `review`, `agent`, `draft` с `approve` ровно один раз,
     последний шаг `done`), `day[]`, `integrations[]`, `alone`, `waits`, `needs[]`, `faq[]` (3 и больше).
   - Общие тексты страницы (заголовки секций, кнопки, «Новый») живут в `dayAgentUi` в том же файле, их трогать не надо.
2. `src/lib/pricing.ts`: строка в `defaultPricing.agentTypePrices[<id>] = { setup, monthly, byokMonthly }`
   (цена по решению владельца, USD). Без строки агент берёт общую подписку `agentSubscription`. Поля цены в Пульте,
   проверка «свой ключ не дороже» и `/api/prices` подхватываются сами. Живые правки владельца работают поверх дефолта.
3. Добавить строку в список страниц 404: `src/content/not-found.ts` (RU и EN, `path: '/ai-team/agent/<id>'`) и путь в
   `tests/e2e/helpers.ts` (список страниц для общих проверок).
4. Новый агент сам попадает в: sitemap (`allAiTeamPaths`), `llms.txt`, JSON-LD списка, фильтр «Популярные»
   (пока «Новый», 30 дней, `NEW_DAYS`), главную (`newDayAgents()`), `/agents.json`.

## Тесты

- `tests/agent-days.test.mjs` гоняет ВСЕ записи: одинаковая форма RU и EN, полнота копирайта, правила текста
  (без тире, без «бот», без России, без процентов и цифр обещаний, без цен в тексте), цена в дефолтах и редактируемая,
  `/agents.json`. Менять не нужно, он упадёт сам, если запись неполная.
- `tests/e2e/agent-day.spec.ts` написан под `reputation`: добавьте такой же блок для нового `id` (рендер, цена,
  демо играет до кнопки и заканчивается, карточка с «Новый» в каталоге и на главной).
- Проверки: `npx next typegen; npm run typecheck; npm run lint; npm test; npm run build`, e2e только своих спеков:
  `E2E_PORT=3430 E2E_DATA_DIR=<tmp> npx playwright test tests/e2e/agent-day.spec.ts`.

## `/agents.json`

Публичная лента каталога (`src/app/agents.json/route.ts`, логика `src/lib/agents-json.ts`, ревалидация 5 минут).
Её читает Shell раз в день для рилсов запуска. Контракт: `{"agents":[{"id","name","pain","does","result","url","launchedAt"}]}`,
строки на русском, `url` абсолютный `https://firtech.pro/ru/ai-team/agent/<id>`, `launchedAt` ISO-дата (у дневных
агентов это `launch` записи; у прежних ролей поля нет). Обязателен только `id`. Новая запись появляется в ленте сама:
`pain` это первая боль из `pains`, `does` это `promise`, `result` это `result`.

## Правила текста

Простые слова, без обещаний роста и выдуманных цифр, без длинных тире, «бот» только как канал, не как продукт.
Примеры демо на вымышленных заведениях, с подписью «Пример».
