import type { AiTeamId, AiTeamTrust } from '../lib/ai-teams'

// «Агент дня» (owner 2026-12-01): one new agent type is published every day, thirty or more in the end, for the Central
// Asia market only. Every type is ONE record in `dayAgents` below: ids, department, trust level, launch date and the
// whole page copy in both languages. The page (`components/ai-team/day-agent-page.tsx`), the catalogue cards, the
// home «new» card, the sitemap, llms.txt and the price editor all read this list. The price is NOT here: it is a line in
// `defaultPricing.agentTypePrices[id]` (lib/pricing.ts), so the owner's live overrides keep working.
// The exact recipe for the next day: docs/agent-of-the-day.md. Copy rules: plain words, no growth promises, no invented
// numbers, no dashes, never «бот» as a product, never Russia as a market.

export type DayAgentLocale = 'ru' | 'en'

export type DemoStep = {
  // `review` is the customer's message in the source app, `agent` is what the agent does or says to the owner,
  // `draft` is a text the agent prepared for approval, `done` is the result after the owner pressed the button.
  kind: 'review' | 'agent' | 'draft' | 'done'
  // The small label above the bubble (the platform, the channel, the author).
  label: string
  text: string
  // Only on the `draft` step: the owner's button. The script waits for the press before it plays the rest.
  approve?: string
}

export type DayAgentCopy = {
  name: string
  headline: string
  promise: string
  result: string
  metaTitle: string
  metaDescription: string
  // Where the agent works, one short line each.
  niches: { id: string; name: string; line: string }[]
  pains: { pain: string; fix: string }[]
  does: string[]
  demo: { title: string; lead: string; example: string; replay: string; steps: DemoStep[] }
  day: { time: string; text: string }[]
  integrations: string[]
  alone: string
  waits: string
  needs: string[]
  faq: { q: string; a: string }[]
}

export type DayAgent = {
  id: string
  // First day on the site (YYYY-MM-DD). The «Новый» mark shows for `NEW_DAYS` days after it.
  launch: string
  dept: AiTeamId
  trust: AiTeamTrust
  copy: Record<DayAgentLocale, DayAgentCopy>
}

export const NEW_DAYS = 30

// Texts shared by every day-agent page. Typed per language, same shape.
export type DayAgentUi = {
  newBadge: string
  back: string
  nicheTitle: string
  painsTitle: string
  painNow: string
  painAfter: string
  doesTitle: string
  dayTitle: string
  trustTitle: string
  aloneLabel: string
  waitsLabel: string
  needsTitle: string
  integrationsTitle: string
  faqTitle: string
  priceTitle: string
  ctaChat: string
  ctaWrite: string
  finalTitle: string
  finalText: string
  otherTitle: string
  newSection: string
  demoBadge: string
  resultLabel: string
}

export const dayAgentUi: Record<DayAgentLocale, DayAgentUi> = {
  ru: {
    newBadge: 'Новый',
    back: 'Все агенты',
    nicheTitle: 'Где работает',
    painsTitle: 'Что меняется в работе',
    painNow: 'Сейчас',
    painAfter: 'С агентом',
    doesTitle: 'Что делает агент',
    dayTitle: 'Один день с агентом',
    trustTitle: 'Кто решает',
    aloneLabel: 'Делает сам',
    waitsLabel: 'Ждёт вашего слова',
    needsTitle: 'Что нужно от вас',
    integrationsTitle: 'Откуда берёт данные и куда пишет',
    faqTitle: 'Вопросы',
    priceTitle: 'Подписка',
    ctaChat: 'Обсудить подключение',
    ctaWrite: 'Написать нам',
    finalTitle: 'Подключим за несколько дней',
    finalText: 'Расскажите, как устроена ваша работа и какими сервисами вы пользуетесь. Агент появится в вашем Telegram, остальное мы настроим сами.',
    otherTitle: 'Другие агенты',
    newSection: 'Новый агент',
    demoBadge: 'Пример',
    resultLabel: 'Результат',
  },
  en: {
    newBadge: 'New',
    back: 'All agents',
    nicheTitle: 'Where it works',
    painsTitle: 'What changes in the work',
    painNow: 'Now',
    painAfter: 'With the agent',
    doesTitle: 'What the agent does',
    dayTitle: 'One day with the agent',
    trustTitle: 'Who decides',
    aloneLabel: 'Does on its own',
    waitsLabel: 'Waits for your word',
    needsTitle: 'What we need from you',
    integrationsTitle: 'Where it reads data and where it writes',
    faqTitle: 'Questions',
    priceTitle: 'Subscription',
    ctaChat: 'Discuss the setup',
    ctaWrite: 'Write to us',
    finalTitle: 'Connected in a few days',
    finalText: 'Tell us how your work runs and which services you use. The agent appears in your Telegram and we set up the rest.',
    otherTitle: 'Other agents',
    newSection: 'New agent',
    demoBadge: 'Example',
    resultLabel: 'Result',
  },
}

export const dayAgents: readonly DayAgent[] = [
  {
    id: 'reputation',
    launch: '2026-12-01',
    dept: 'marketing',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Отзывы и репутация',
        headline: 'Ни один отзыв не остаётся без ответа',
        promise:
          'Агент собирает отзывы из 2ГИС, Google Maps и комментариев в Instagram, готовит ответы и присылает вам на одобрение. О плохом отзыве вы узнаёте в Telegram через считанные минуты.',
        result: 'каждый отзыв замечен, на каждый есть готовый вежливый ответ, по понедельникам в Telegram приходит сводка рейтинга',
        metaTitle: 'ИИ-агент «Отзывы и репутация» для клиник, салонов, кафе и магазинов | Fir Tech',
        metaDescription:
          'Агент собирает отзывы из 2ГИС, Google Maps и Instagram, готовит ответы на одобрение, просит отзыв у клиентов после визита и сообщает о плохих отзывах в Telegram.',
        niches: [
          { id: 'clinic', name: 'Клиники', line: 'Отзыв о враче или очереди требует спокойного ответа без лишних подробностей о пациенте.' },
          { id: 'salon', name: 'Салоны', line: 'Мастеров много, отзывов тоже. Агент следит за всеми карточками сразу.' },
          { id: 'cafe', name: 'Кафе', line: 'Гости пишут вечером и в выходные, когда вы заняты в зале. Ответ готов к утру.' },
          { id: 'shop', name: 'Магазины', line: 'Отзывы о товаре, доставке и обмене приходят в разные места. Агент собирает их в одну ленту.' },
          { id: 'auto', name: 'Автосервисы', line: 'Недовольный клиент пишет в 2ГИС раньше, чем звонит вам. Вы узнаёте об этом первым.' },
        ],
        pains: [
          {
            pain: 'Отзывы лежат в трёх приложениях, и вы заходите туда раз в месяц.',
            fix: 'Агент читает все площадки сам и показывает вам одну ленту.',
          },
          {
            pain: 'Хороший ответ на злой отзыв пишется час, и руки до него не доходят.',
            fix: 'Агент готовит спокойный черновик, вы правите одно слово или нажимаете «Одобрить».',
          },
          {
            pain: 'Довольные клиенты уходят и не оставляют ни слова.',
            fix: 'После визита агент напоминает клиенту, что отзыв можно оставить, и даёт ссылку.',
          },
        ],
        does: [
          'Собирает новые отзывы из 2ГИС, Google Maps и комментариев в Instagram.',
          'Готовит ответ на каждый отзыв в тоне вашего заведения и присылает на одобрение.',
          'Сообщает в Telegram о плохом отзыве сразу, как он появился.',
          'После визита просит клиента оставить отзыв и даёт прямую ссылку на нужную площадку.',
          'По понедельникам присылает сводку: рейтинг на каждой площадке, новые отзывы, что повторяется в жалобах.',
          'Помнит, как вы отвечаете, и со временем пишет черновики ближе к вашему голосу.',
        ],
        demo: {
          title: 'Плохой отзыв, спокойный ответ, ваше «да»',
          lead: 'Так выглядит минута из жизни агента. Это пример на вымышленном салоне, он проигрывается сам.',
          example: 'Пример на вымышленном салоне',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: '2ГИС · Салон «Лотос» · 1 звезда',
              text: 'Ждала мастера сорок минут, администратор даже не извинился. Окрашивание вышло неровным, больше не приду.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Новый отзыв на 1 звезду в 2ГИС. Клиентка недовольна ожиданием и результатом окрашивания. Черновик ответа готов.',
            },
            {
              kind: 'draft',
              label: 'Черновик ответа',
              text: 'Здравствуйте! Спасибо, что написали, и простите за ожидание: так не должно быть. Мы хотим разобраться с окрашиванием и всё исправить. Напишите нам в Telegram или позвоните администратору, подберём удобное время.',
              approve: 'Одобрить и опубликовать',
            },
            {
              kind: 'done',
              label: '2ГИС · ответ заведения',
              text: 'Ответ опубликован. В сводке за неделю этот отзыв отмечен как «ответ дан».',
            },
          ],
        },
        day: [
          { time: 'Утро', text: 'Агент проверяет все площадки и собирает ночные отзывы в одну ленту.' },
          { time: 'Днём', text: 'На пять звёзд готовит короткую благодарность. На одну звезду пишет вам в Telegram сразу.' },
          { time: 'После визитов', text: 'Просит клиентов оставить отзыв и даёт ссылку на карточку.' },
          { time: 'Вечер', text: 'Вы смотрите черновики и одобряете их одним нажатием.' },
          { time: 'Понедельник', text: 'В Telegram приходит сводка рейтинга за неделю.' },
        ],
        integrations: ['2ГИС', 'Google Maps', 'Комментарии в Instagram', 'Telegram', 'WhatsApp для просьбы об отзыве', 'Ваша таблица визитов или CRM'],
        alone: 'Читает отзывы, готовит черновики, пишет вам о плохих отзывах, присылает сводку, напоминает клиентам об отзыве после визита.',
        waits: 'Любой ответ публикуется только после вашего одобрения. Возврат денег, скидки и извинения от лица заведения решаете вы.',
        needs: [
          'Доступ к карточкам заведения в 2ГИС и Google Maps.',
          'Подключённый профиль Instagram, если нужны комментарии.',
          'Пара примеров ваших ответов гостям, чтобы агент поймал тон.',
          'Список визитов или контакты клиентов, если нужны просьбы об отзыве.',
        ],
        faq: [
          { q: 'Агент отвечает гостям сам?', a: 'Нет. Он готовит ответ, а публикуете вы одним нажатием.' },
          { q: 'Что с несправедливым или фейковым отзывом?', a: 'Агент помечает его и объясняет, почему он выглядит странно. Жалобу на площадку подаёте вы, мы подскажем текст.' },
          { q: 'Как агент просит отзыв?', a: 'После визита отправляет клиенту короткое сообщение со ссылкой на вашу карточку. Один раз, без напоминаний. Клиент сам решает, писать или нет.' },
          { q: 'Это подходит для одной точки?', a: 'Да. Для нескольких адресов уточним условия при подключении.' },
        ],
      },
      en: {
        name: 'Reviews and reputation',
        headline: 'No review goes without an answer',
        promise:
          'The agent collects reviews from 2GIS, Google Maps and Instagram comments, drafts replies and sends them to you for approval. You hear about a bad review in Telegram within minutes.',
        result: 'every review is seen, every one has a polite draft reply, and a rating digest reaches Telegram on Mondays',
        metaTitle: 'AI agent for reviews and reputation: clinics, salons, cafes, shops | Fir Tech',
        metaDescription:
          'The agent collects reviews from 2GIS, Google Maps and Instagram, drafts replies for approval, asks clients for a review after a visit and alerts you in Telegram about bad ones.',
        niches: [
          { id: 'clinic', name: 'Clinics', line: 'A review about a doctor or a queue needs a calm answer that gives away nothing about the patient.' },
          { id: 'salon', name: 'Salons', line: 'There are many masters and many reviews. The agent watches every listing at once.' },
          { id: 'cafe', name: 'Cafes', line: 'Guests write in the evening and at weekends, when you are busy in the hall. The reply is ready by morning.' },
          { id: 'shop', name: 'Shops', line: 'Reviews about goods, delivery and returns land in different places. The agent gathers them into one feed.' },
          { id: 'auto', name: 'Auto service', line: 'An unhappy client posts on 2GIS before calling you. You find out first.' },
        ],
        pains: [
          {
            pain: 'Reviews sit in three apps and you open them once a month.',
            fix: 'The agent reads every platform itself and shows you one feed.',
          },
          {
            pain: 'A good answer to an angry review takes an hour, so it never gets written.',
            fix: 'The agent drafts a calm reply. You change a word or press Approve.',
          },
          {
            pain: 'Happy clients leave and never write a word.',
            fix: 'After a visit the agent reminds the client that a review is possible and gives the link.',
          },
        ],
        does: [
          'Collects new reviews from 2GIS, Google Maps and Instagram comments.',
          'Drafts a reply to each review in your venue\'s tone and sends it for approval.',
          'Tells you in Telegram about a bad review as soon as it appears.',
          'Asks the client for a review after a visit and gives the direct link to the right platform.',
          'On Mondays sends a digest: the rating on every platform, new reviews, what keeps coming up in complaints.',
          'Remembers how you answer and writes drafts closer to your voice over time.',
        ],
        demo: {
          title: 'A bad review, a calm reply, your yes',
          lead: 'This is one minute of the agent\'s work. The example uses an invented salon and plays by itself.',
          example: 'Example with an invented salon',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: '2GIS · Lotus salon · 1 star',
              text: 'I waited forty minutes for my stylist and the administrator never apologised. The colour came out uneven. I will not come back.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'New 1-star review on 2GIS. The client is unhappy about the wait and the colour. A draft reply is ready.',
            },
            {
              kind: 'draft',
              label: 'Draft reply',
              text: 'Hello! Thank you for writing, and we are sorry for the wait: it should not happen. We want to look into the colour and put it right. Message us in Telegram or call the administrator and we will find a time that suits you.',
              approve: 'Approve and publish',
            },
            {
              kind: 'done',
              label: '2GIS · reply from the venue',
              text: 'The reply is published. In the weekly digest this review is marked as answered.',
            },
          ],
        },
        day: [
          { time: 'Morning', text: 'The agent checks every platform and gathers the night\'s reviews into one feed.' },
          { time: 'Daytime', text: 'For five stars it drafts a short thank-you. For one star it writes to you in Telegram at once.' },
          { time: 'After visits', text: 'Asks clients to leave a review and gives the link to your listing.' },
          { time: 'Evening', text: 'You look through the drafts and approve them with one tap.' },
          { time: 'Monday', text: 'The weekly rating digest arrives in Telegram.' },
        ],
        integrations: ['2GIS', 'Google Maps', 'Instagram comments', 'Telegram', 'WhatsApp for the review request', 'Your visit sheet or CRM'],
        alone: 'Reads reviews, drafts replies, tells you about bad reviews, sends the digest, reminds clients about a review after a visit.',
        waits: 'Every reply is published only after you approve it. Refunds, discounts and apologies on behalf of the venue stay with you.',
        needs: [
          'Access to your listings on 2GIS and Google Maps.',
          'A connected Instagram profile if you want the comments.',
          'A few examples of how you answer guests, so the agent catches the tone.',
          'A list of visits or client contacts if you want review requests.',
        ],
        faq: [
          { q: 'Does the agent answer guests by itself?', a: 'No. It drafts the reply and you publish it with one tap.' },
          { q: 'What about an unfair or fake review?', a: 'The agent flags it and explains why it looks odd. You file the complaint with the platform and we help with the text.' },
          { q: 'How does the agent ask for a review?', a: 'After a visit it sends the client one short message with a link to your listing. Once, with no reminders. The client decides whether to write.' },
          { q: 'Does it suit a single location?', a: 'Yes. For several addresses we confirm the terms when we set it up.' },
        ],
      },
    },
  },
  {
    id: 'tender-radar',
    launch: '2026-12-18',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Тендерный радар',
        headline: 'Подходящий лот не проходит мимо вас',
        promise:
          'Агент следит за лотами на порталах госзакупок Центральной Азии, отбирает подходящие по вашим правилам и сразу пишет вам в Telegram. По сильному совпадению готовит черновик заявки на ваше одобрение.',
        result: 'подходящие лоты замечены в день публикации, по каждому сильному совпадению есть черновик заявки, а утром в Telegram приходит короткая сводка',
        metaTitle: 'ИИ-агент «Тендерный радар»: лоты госзакупок в Казахстане и Центральной Азии | Fir Tech',
        metaDescription:
          'Агент следит за лотами на zakup.gov.kz и других порталах Центральной Азии, отбирает подходящие по вашим правилам, сразу пишет в Telegram и готовит черновик заявки на одобрение.',
        niches: [
          { id: 'build', name: 'Строительство и ремонт', line: 'Лоты на подряд выходят каждый день, а срок подачи короткий. Вы видите нужный лот в день публикации.' },
          { id: 'supply', name: 'Поставки товаров', line: 'Канцелярия, продукты, мебель, оборудование. Агент ищет по вашим товарным словам, а не по всему списку.' },
          { id: 'it', name: 'ИТ и связь', line: 'Сайты, программы, камеры, сети. Лот легко потерять среди тысяч других, агент не теряет.' },
          { id: 'service', name: 'Услуги', line: 'Охрана, уборка, перевозки, обучение. Фильтр по региону и бюджету отсекает лишнее.' },
          { id: 'equipment', name: 'Техника и запчасти', line: 'Заказчики покупают одно и то же из года в год. Агент заметит повторный лот сразу.' },
        ],
        pains: [
          {
            pain: 'Нужный лот находится случайно, когда срок подачи уже подходит к концу.',
            fix: 'Агент проверяет портал сам и пишет вам в день публикации, пока времени достаточно.',
          },
          {
            pain: 'Каждое утро уходит на ручной просмотр длинного списка лотов.',
            fix: 'Вы получаете короткую сводку: что подходит, какой бюджет, до какого числа подача.',
          },
          {
            pain: 'Заявку приходится собирать с нуля, и на хороший лот не хватает времени.',
            fix: 'Агент готовит черновик с данными заказчика и лота. Цену и срок вы вписываете сами.',
          },
        ],
        does: [
          'Следит за новыми лотами на порталах госзакупок: Казахстан, Узбекистан, Кыргызстан, Таджикистан.',
          'Оценивает каждый лот по вашим правилам: ключевые слова, регион, диапазон бюджета, стоп-слова, оставшееся время.',
          'При сильном совпадении сразу пишет вам в Telegram и объясняет, чем лот подходит.',
          'Раз в сутки присылает сводку: новые лоты, подходящие, сильные и те, у кого подача заканчивается в ближайшие дни.',
          'Готовит черновик заявки на одобрение. На месте цены и срока стоят метки, их заполняете вы.',
          'Принимает выгрузку лотов из файла, если доступ к порталу ещё не настроен.',
        ],
        demo: {
          title: 'Лот на портале, сильное совпадение, черновик заявки',
          lead: 'Так выглядит одна минута из жизни агента. Это пример на вымышленной компании и вымышленном лоте, он проигрывается сам.',
          example: 'Пример на вымышленной компании',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Портал госзакупок · новый лот',
              text: 'Охрана административного здания, Астана. Заказчик: районный акимат. Подача заявок открыта ещё несколько дней.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Сильное совпадение для компании «Щит». В названии есть «охрана», регион ваш, бюджет в вашем диапазоне, срок подачи ещё есть. Черновик заявки готов.',
            },
            {
              kind: 'draft',
              label: 'Черновик заявки',
              text: 'Кому: районный акимат. По лоту: охрана административного здания. Компания «Щит» предлагает выполнить услугу на условиях тендерной документации. Цена: [цена]. Срок: [срок]. О компании: лицензия на охранную деятельность.',
              approve: 'Одобрить черновик',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Черновик одобрен и у вас. Впишите цену и срок вместо меток и подайте заявку на портале сами. Агент ничего не отправляет.',
            },
          ],
        },
        day: [
          { time: 'Утро', text: 'Агент собирает новые лоты за ночь и присылает короткую сводку в Telegram.' },
          { time: 'В течение дня', text: 'Раз в несколько минут проверяет порталы. При сильном совпадении пишет вам сразу.' },
          { time: 'После сигнала', text: 'Вы смотрите лот и черновик заявки, правите текст и одобряете.' },
          { time: 'Перед сроком', text: 'В сводке отмечены лоты, у которых подача заканчивается в ближайшие три дня.' },
          { time: 'Вечер', text: 'Вы вписываете цену и срок и подаёте заявку на портале сами.' },
        ],
        integrations: ['zakup.gov.kz (Казахстан)', 'Порталы госзакупок Узбекистана, Кыргызстана и Таджикистана', 'Выгрузка лотов в файле', 'Telegram', 'Ваша почта или таблица для заявок'],
        alone: 'Читает лоты, оценивает их по вашим правилам, пишет вам о сильных совпадениях, присылает сводку, готовит черновик заявки.',
        waits: 'Заявку подаёте только вы. Цену и срок поставки агент не называет никогда: на их месте стоят метки для вас.',
        needs: [
          'Список ключевых слов, регионов и диапазон бюджета, которые вам подходят.',
          'Доступ к порталу: регистрация компании и электронная подпись остаются у вас. Условия доступа к данным уточняем при подключении.',
          'Пара ваших прошлых заявок, чтобы черновик звучал как ваш.',
          'Короткие факты о компании для черновика: лицензии, опыт. Их пишете вы.',
        ],
        faq: [
          { q: 'Агент сам подаёт заявки?', a: 'Нет. Он готовит черновик и присылает вам. Подаёте заявку вы, на самом портале.' },
          { q: 'Кто пишет цену?', a: 'Вы. В черновике на месте цены и срока стоят метки, агент их не заполняет.' },
          { q: 'Модель решает, какой лот подходит?', a: 'Нет. Отбор идёт по понятным правилам, которые вы задаёте. По каждому лоту агент пишет, чем он подошёл.' },
          { q: 'Что если доступ к порталу ещё не настроен?', a: 'Лоты можно загружать файлом из выгрузки портала. Остальное работает так же. Прямое подключение добавляем, когда будет доступ.' },
        ],
      },
      en: {
        name: 'Tender radar',
        headline: 'The right lot does not pass you by',
        promise:
          'The agent watches lots on public procurement portals in Central Asia, picks the ones that fit your rules and writes to you in Telegram at once. For a strong match it drafts an application for your approval.',
        result: 'fitting lots are noticed on the day they are published, every strong match has a draft application, and a short digest reaches Telegram in the morning',
        metaTitle: 'AI agent Tender radar: public procurement lots in Kazakhstan and Central Asia | Fir Tech',
        metaDescription:
          'The agent watches lots on zakup.gov.kz and other Central Asia portals, picks the ones that fit your rules, alerts you in Telegram and drafts an application for approval.',
        niches: [
          { id: 'build', name: 'Building and repair', line: 'Contract lots appear every day and the deadline is short. You see the right lot on the day it is published.' },
          { id: 'supply', name: 'Supply of goods', line: 'Stationery, food, furniture, equipment. The agent searches your product words, not the whole list.' },
          { id: 'it', name: 'IT and telecom', line: 'Websites, software, cameras, networks. A lot is easy to lose among thousands of others, the agent does not lose it.' },
          { id: 'service', name: 'Services', line: 'Security, cleaning, transport, training. A filter by region and budget cuts the rest.' },
          { id: 'equipment', name: 'Equipment and parts', line: 'Buyers order the same things year after year. The agent notices a repeat lot at once.' },
        ],
        pains: [
          {
            pain: 'The right lot is found by chance when the deadline is almost here.',
            fix: 'The agent checks the portal itself and writes to you on the day of publication, while there is time.',
          },
          {
            pain: 'Every morning goes on scrolling a long list of lots by hand.',
            fix: 'You get a short digest: what fits, the budget and the date applications close.',
          },
          {
            pain: 'The application has to be built from scratch and a good lot gets no time.',
            fix: 'The agent drafts it with the buyer and lot details. You fill in the price and the term yourself.',
          },
        ],
        does: [
          'Watches new lots on public procurement portals: Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan.',
          'Scores every lot by your rules: keywords, region, budget range, stop words, time left.',
          'On a strong match writes to you in Telegram at once and explains why the lot fits.',
          'Once a day sends a digest: new lots, fitting ones, strong ones and those closing in the next few days.',
          'Drafts an application for approval. Markers stand where the price and the term go, and you fill them in.',
          'Accepts a file export of lots when portal access is not set up yet.',
        ],
        demo: {
          title: 'A lot on the portal, a strong match, a draft application',
          lead: 'This is one minute of the agent\'s work. The example uses an invented company and an invented lot and plays by itself.',
          example: 'Example with an invented company',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Procurement portal · new lot',
              text: 'Security of an administrative building, Astana. Buyer: the district administration. Applications stay open for a few more days.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Strong match for the company Shield. The title says security, the region is yours, the budget is in your range and there is time left. A draft application is ready.',
            },
            {
              kind: 'draft',
              label: 'Draft application',
              text: 'To: the district administration. Lot: security of an administrative building. The company Shield offers to provide the service on the terms of the tender documents. Price: [price]. Term: [term]. About the company: a licence for security work.',
              approve: 'Approve the draft',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The draft is approved and in your hands. Fill in the price and the term in place of the markers and submit the application on the portal yourself. The agent sends nothing.',
            },
          ],
        },
        day: [
          { time: 'Morning', text: 'The agent gathers the lots that appeared overnight and sends a short digest to Telegram.' },
          { time: 'During the day', text: 'Checks the portals every few minutes. On a strong match it writes to you at once.' },
          { time: 'After an alert', text: 'You look at the lot and the draft application, edit the text and approve.' },
          { time: 'Before a deadline', text: 'The digest marks the lots whose applications close within three days.' },
          { time: 'Evening', text: 'You fill in the price and the term and submit the application on the portal yourself.' },
        ],
        integrations: ['zakup.gov.kz (Kazakhstan)', 'Public procurement portals of Uzbekistan, Kyrgyzstan and Tajikistan', 'A file export of lots', 'Telegram', 'Your mail or sheet for applications'],
        alone: 'Reads lots, scores them by your rules, tells you about strong matches, sends the digest, drafts the application.',
        waits: 'Only you submit the application. The agent never names a price or a delivery term: markers stand there for you.',
        needs: [
          'A list of keywords, regions and a budget range that suit you.',
          'Portal access: company registration and the electronic signature stay with you. We confirm the data access terms when we set it up.',
          'A couple of your past applications, so the draft sounds like you.',
          'Short facts about the company for the draft: licences, experience. You write them.',
        ],
        faq: [
          { q: 'Does the agent submit applications by itself?', a: 'No. It drafts the text and sends it to you. You submit the application on the portal.' },
          { q: 'Who writes the price?', a: 'You do. In the draft, markers stand where the price and the term go, and the agent does not fill them.' },
          { q: 'Does a model decide which lot fits?', a: 'No. Selection follows plain rules that you set. For every lot the agent says why it fits.' },
          { q: 'What if portal access is not set up yet?', a: 'You can load lots from a file exported from the portal. The rest works the same. We add the direct connection when access exists.' },
        ],
      },
    },
  },
  {
    id: 'reactivation',
    launch: '2026-12-21',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Возврат клиентов и напоминания',
        headline: 'Клиенты возвращаются, а не пропадают',
        promise:
          'Агент смотрит вашу клиентскую базу, находит тех, кому пора на следующий визит, и готовит каждому тёплое напоминание. Вы одобряете текст, и только после этого сообщение уходит клиенту.',
        result: 'каждый день у вас на одобрении готовые напоминания тем, кому пора прийти, а раз в неделю приходит отчёт, кто вернулся',
        metaTitle: 'ИИ-агент «Возврат клиентов»: напоминания клиникам, салонам и автосервисам | Fir Tech',
        metaDescription:
          'Агент находит клиентов, которым пора на повторный визит, готовит напоминания на ваше одобрение и показывает, кто вернулся. Для клиник, салонов и автосервисов Центральной Азии.',
        niches: [
          { id: 'clinic', name: 'Клиники и стоматологии', line: 'Профосмотр и чистка повторяются по графику. Агент напоминает вовремя и не касается диагнозов.' },
          { id: 'salon', name: 'Салоны красоты', line: 'Стрижка, окрашивание, маникюр: у каждой услуги свой срок. Агент считает его по вашим правилам.' },
          { id: 'auto', name: 'Автосервисы', line: 'Замена масла, сезонная смена шин, техосмотр. Клиент получает напоминание, пока не забыл.' },
          { id: 'fitness', name: 'Студии и фитнес', line: 'Клиент пропал на пару недель. Агент мягко напомнит о себе до того, как он уйдёт совсем.' },
          { id: 'courses', name: 'Курсы и школы', line: 'Закончился один курс, пора предложить следующий. Агент напоминает, а выбирает клиент.' },
        ],
        pains: [
          {
            pain: 'Клиент приходил, остался доволен и просто забыл вернуться.',
            fix: 'Агент знает срок по каждой услуге и готовит напоминание, когда он подходит.',
          },
          {
            pain: 'Звонить всей базе вручную некому и некогда, поэтому не звонят никому.',
            fix: 'Каждое утро вы получаете готовые тексты. Остаётся одобрить или поправить.',
          },
          {
            pain: 'Рассылка всем подряд раздражает клиентов, часть из них отписывается.',
            fix: 'Агент пишет только тем, кому пора, не чаще положенного срока, и никогда не пишет отказавшимся.',
          },
        ],
        does: [
          'Принимает список клиентов из файла или из вашей CRM: имя, контакт, дата последнего визита, услуга.',
          'Считает, кому пора напомнить, по вашим правилам: у каждой услуги свой срок возврата.',
          'Готовит каждому короткое тёплое напоминание по имени. Как записаться и предложение вписываете вы, агент их не придумывает.',
          'Не пишет одному клиенту слишком часто и никогда не пишет тем, кто попросил не писать.',
          'Отправляет сообщение только после вашего одобрения, через канал, который у вас подключён.',
          'Раз в неделю присылает отчёт: сколько напоминаний ушло, кто вернулся, кому пора сейчас.',
        ],
        demo: {
          title: 'Клиентка давно не была, агент готовит напоминание',
          lead: 'Так выглядит одна минута из жизни агента. Это пример на вымышленной стоматологии и вымышленной клиентке, он проигрывается сам.',
          example: 'Пример на вымышленной клинике',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'База клиентов · запись',
              text: 'Мадина, профессиональная чистка зубов, последний визит около полугода назад. По правилам клиники повторная чистка раз в полгода.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Сегодня подготовил напоминания для клиентов, которым пора на повторный визит. Среди них Мадина. Пока вы не одобрите текст, ей ничего не уйдёт.',
            },
            {
              kind: 'draft',
              label: 'Напоминание клиентке',
              text: 'Здравствуйте, Мадина! Пора на следующий визит в клинику «Улыбка» (чистка зубов). Запись по телефону, который указан у нас на сайте.',
              approve: 'Одобрить напоминание',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Напоминание одобрено и отправлено через ваш канал. Если Мадина запишется, в недельном отчёте она будет среди вернувшихся.',
            },
          ],
        },
        day: [
          { time: 'Утро', text: 'Агент сверяет базу с правилами и готовит напоминания тем, кому пора.' },
          { time: 'Перед обедом', text: 'Вы видите короткий список и тексты. Правите, что нужно, и одобряете.' },
          { time: 'После одобрения', text: 'Сообщения уходят клиентам через ваш канал. Тем, кто отказался, не пишут.' },
          { time: 'В течение дня', text: 'Клиенты отвечают и записываются у вас как обычно. Агент в переписку не вмешивается.' },
          { time: 'Раз в неделю', text: 'Приходит отчёт: сколько напоминаний ушло и кто вернулся.' },
        ],
        integrations: ['Файл со списком клиентов', 'YCLIENTS', 'amoCRM', 'Информационная система клиники', 'Telegram, WhatsApp Business, SMS'],
        alone: 'Читает базу, считает, кому пора, готовит тексты, ведёт учёт отправленного и присылает отчёт.',
        waits: 'Клиенту ничего не уходит без вашего одобрения. Скидки, цены и обещания результата агент не называет: предложение вписываете вы.',
        needs: [
          'Список клиентов с датой последнего визита и услугой. Подойдёт выгрузка из вашей программы или таблица.',
          'Сроки возврата по вашим услугам: через сколько обычно приходят снова.',
          'Канал, которым вы уже пишете клиентам, и согласие клиентов получать сообщения.',
          'Строка о том, как записаться, и предложение, если оно у вас есть. Их пишете вы.',
        ],
        faq: [
          { q: 'Агент сам пишет клиентам?', a: 'Нет. Он готовит текст и показывает вам. Сообщение уходит только после вашего одобрения.' },
          { q: 'Что если клиент попросил не писать?', a: 'Его отметка сохраняется, и агент больше не готовит ему напоминаний, даже если база обновится.' },
          { q: 'Агент придумывает скидки?', a: 'Нет. Скидки и предложения вы пишете сами, агент только подставляет вашу строку в текст.' },
          { q: 'Нужна ли CRM?', a: 'Нет. Для начала хватит таблицы или выгрузки. Подключение к CRM добавляем, когда будет доступ.' },
        ],
      },
      en: {
        name: 'Client return and reminders',
        headline: 'Clients come back instead of drifting away',
        promise:
          'The agent looks through your client base, finds those who are due for the next visit and drafts a warm reminder for each. You approve the text, and only then does the message reach the client.',
        result: 'every day you get ready reminders for the clients who are due to come back, and once a week a report shows who returned',
        metaTitle: 'AI agent Client return: reminders for clinics, salons and car services | Fir Tech',
        metaDescription:
          'The agent finds clients who are due for a repeat visit, drafts reminders for your approval and shows who came back. For clinics, salons and car services in Central Asia.',
        niches: [
          { id: 'clinic', name: 'Clinics and dentists', line: 'Check-ups and cleaning repeat on a schedule. The agent reminds on time and never touches diagnoses.' },
          { id: 'salon', name: 'Beauty salons', line: 'Haircut, colouring, manicure: each service has its own interval. The agent counts it by your rules.' },
          { id: 'auto', name: 'Car services', line: 'Oil change, seasonal tyres, inspection. The client gets a reminder before they forget.' },
          { id: 'fitness', name: 'Studios and fitness', line: 'A client has vanished for a couple of weeks. The agent gently reminds them before they leave for good.' },
          { id: 'courses', name: 'Courses and schools', line: 'One course is over and it is time to offer the next. The agent reminds, the client chooses.' },
        ],
        pains: [
          {
            pain: 'A client came, was happy and simply forgot to return.',
            fix: 'The agent knows the interval for each service and drafts a reminder when it comes.',
          },
          {
            pain: 'Nobody has time to call the whole base by hand, so nobody is called.',
            fix: 'Every morning you get ready texts. You only approve or edit.',
          },
          {
            pain: 'A mailing to everyone annoys clients and some unsubscribe.',
            fix: 'The agent writes only to those who are due, no more often than allowed, and never to those who opted out.',
          },
        ],
        does: [
          'Takes a client list from a file or your CRM: name, contact, date of the last visit, service.',
          'Works out who is due by your rules: every service has its own return interval.',
          'Drafts a short warm reminder with the client\'s name. How to book and the offer are written by you, the agent invents neither.',
          'Never writes to one client too often and never to those who asked not to be written to.',
          'Sends a message only after your approval, through the channel you have connected.',
          'Once a week sends a report: how many reminders went out, who came back, who is due now.',
        ],
        demo: {
          title: 'A client has not visited for a while, the agent drafts a reminder',
          lead: 'This is one minute of the agent\'s work. The example uses an invented dental clinic and an invented client and plays by itself.',
          example: 'Example with an invented clinic',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Client base · record',
              text: 'Madina, professional teeth cleaning, last visit about six months ago. By the clinic\'s rules, cleaning repeats every six months.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Today I prepared reminders for the clients who are due for a repeat visit. Madina is one of them. Nothing goes to her until you approve the text.',
            },
            {
              kind: 'draft',
              label: 'Reminder to the client',
              text: 'Hello, Madina! It is about time for your next visit to the clinic Smile (teeth cleaning). To book, use the phone number on our site.',
              approve: 'Approve the reminder',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The reminder is approved and sent through your channel. If Madina books, she will be among those who returned in the weekly report.',
            },
          ],
        },
        day: [
          { time: 'Morning', text: 'The agent checks the base against the rules and drafts reminders for those who are due.' },
          { time: 'Before lunch', text: 'You see a short list and the texts. Edit what you need and approve.' },
          { time: 'After approval', text: 'Messages go to clients through your channel. Those who opted out are not written to.' },
          { time: 'During the day', text: 'Clients reply and book with you as usual. The agent does not join the conversation.' },
          { time: 'Once a week', text: 'A report arrives: how many reminders went out and who came back.' },
        ],
        integrations: ['A file with the client list', 'YCLIENTS', 'amoCRM', 'A clinic information system', 'Telegram, WhatsApp Business, SMS'],
        alone: 'Reads the base, works out who is due, drafts the texts, keeps track of what was sent and sends the report.',
        waits: 'Nothing goes to a client without your approval. The agent names no discounts, prices or promised results: you write the offer.',
        needs: [
          'A client list with the date of the last visit and the service. An export from your software or a sheet will do.',
          'Return intervals for your services: how long until clients usually come again.',
          'The channel you already use to write to clients, and your clients\' consent to receive messages.',
          'A line on how to book, and an offer if you have one. You write them.',
        ],
        faq: [
          { q: 'Does the agent write to clients by itself?', a: 'No. It drafts the text and shows it to you. The message goes out only after your approval.' },
          { q: 'What if a client asked not to be written to?', a: 'The mark stays, and the agent drafts no more reminders for that client, even when the base is refreshed.' },
          { q: 'Does the agent invent discounts?', a: 'No. You write discounts and offers yourself, the agent only inserts your line into the text.' },
          { q: 'Do I need a CRM?', a: 'No. A sheet or an export is enough to start. We add the CRM connection when access exists.' },
        ],
      },
    },
  },
  {
    id: 'tutor',
    launch: '2026-12-22',
    dept: 'support',
    trust: 'propose',
    copy: {
      ru: {
        name: 'ИИ-репетитор для школ',
        headline: 'Ученики повторяют вовремя и не забывают пройденное',
        promise:
          'Агент берёт карточки вашего курса, для каждого ученика сам считает, что пора повторить, и готовит напоминание. Вы одобряете текст, и только после этого сообщение уходит ученику.',
        result: 'ученики возвращаются к повторению в нужный день, а раз в неделю вы получаете отчёт, кто занимался и что забывают чаще всего',
        metaTitle: 'ИИ-репетитор для школ и курсов: повторение по интервалам и напоминания | Fir Tech',
        metaDescription:
          'Агент ведёт интервальное повторение каждого ученика по карточкам вашего курса, готовит напоминания на ваше одобрение и присылает недельный отчёт. Для школ и курсов Центральной Азии.',
        niches: [
          { id: 'language', name: 'Языковые курсы', line: 'Слова и фразы забываются без повторения. Агент возвращает каждое слово ученику в тот день, когда оно начинает забываться.' },
          { id: 'exam', name: 'Подготовка к экзаменам', line: 'Формулы, даты, определения. Карточки по вашей программе, а повторение расписано под каждого ученика.' },
          { id: 'school', name: 'Частные школы и репетиторы', line: 'Вы ведёте урок, агент следит, чтобы изученное между уроками не терялось.' },
          { id: 'kids', name: 'Детские центры', line: 'Напоминание можно получать родителю. Ребёнок занимается коротко, а вы видите, кто пропал.' },
          { id: 'corporate', name: 'Корпоративное обучение', line: 'Правила, продукты, регламенты. Сотрудники повторяют их понемногу, а не раз в год перед проверкой.' },
        ],
        pains: [
          {
            pain: 'Ученик хорошо ответил на уроке, а через неделю уже не помнит.',
            fix: 'Агент возвращает каждую карточку через растущие промежутки, как раз перед тем, как она забудется.',
          },
          {
            pain: 'Напоминать каждому ученику вручную вы не успеваете.',
            fix: 'Каждый день у вас готовые тексты для тех, кому пора заниматься. Остаётся одобрить.',
          },
          {
            pain: 'Вы узнаёте, что ученик пропал, когда он уже ушёл с курса.',
            fix: 'В недельном отчёте видно, кто давно не занимался и какие темы забывают чаще всего.',
          },
        ],
        does: [
          'Принимает карточки курса (вопрос и ответ) и список учеников из таблицы или из вашей платформы.',
          'Для каждого ученика отдельно считает, какие карточки пора повторить, по методу интервального повторения.',
          'Собирает короткое занятие на сегодня: сначала то, что пора повторить, потом несколько новых карточек.',
          'Готовит ученику напоминание по имени. Где заниматься, указываете вы, агент ничего не придумывает.',
          'Отправляет сообщение только после вашего одобрения и никогда не пишет тем, кто попросил не писать.',
          'Раз в неделю присылает отчёт: кто занимался, сколько ответов, кто пропал, что забывают чаще всего.',
        ],
        demo: {
          title: 'Ученица пропустила повторение, агент готовит напоминание',
          lead: 'Так выглядит одна минута из жизни агента. Это пример на вымышленной языковой школе и вымышленной ученице, он проигрывается сам.',
          example: 'Пример на вымышленной школе',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Карточки курса · ученица',
              text: 'Мадина учит английские слова по теме «Путешествия». Десять карточек она уже проходила и по четырём из них пора повторить.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Сегодня подготовил напоминания ученикам, у которых накопились карточки на повторение. Среди них Мадина. Пока вы не одобрите текст, ей ничего не уйдёт.',
            },
            {
              kind: 'draft',
              label: 'Напоминание ученице',
              text: 'Здравствуйте, Мадина! Пора на короткое повторение в школе «Лингва». Карточек на сегодня: 4. Заниматься можно в чате школы.',
              approve: 'Одобрить напоминание',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Напоминание одобрено и отправлено через ваш канал. Ответы Мадины попадут в недельный отчёт.',
            },
          ],
        },
        day: [
          { time: 'Вечер', text: 'Агент сверяет карточки каждого ученика и находит тех, у кого накопилось повторение.' },
          { time: 'Следом', text: 'Вы видите короткий список и тексты. Правите, что нужно, и одобряете.' },
          { time: 'После одобрения', text: 'Напоминания уходят через ваш канал. Тем, кто отказался, не пишут.' },
          { time: 'На занятии', text: 'Ученик отвечает на карточки, а агент записывает ответы и назначает следующий срок.' },
          { time: 'Раз в неделю', text: 'Приходит отчёт: кто занимался, кто пропал и какие карточки забывают чаще всего.' },
        ],
        integrations: ['Таблица с карточками и учениками', 'Google Таблицы', 'Платформа курсов (GetCourse, Moodle)', 'Telegram, WhatsApp Business'],
        alone: 'Хранит карточки, считает сроки повторения для каждого ученика, готовит тексты, записывает ответы и присылает отчёт.',
        waits: 'Ученику ничего не уходит без вашего одобрения. Агент не обещает оценок и результатов экзамена и не придумывает ссылки и время занятий.',
        needs: [
          'Карточки вашего курса: вопрос и ответ. Подойдёт таблица, мы поможем превратить уроки в карточки.',
          'Список учеников и канал, которым вы уже с ними общаетесь.',
          'Согласие учеников или родителей получать напоминания.',
          'Строка о том, где и как заниматься. Её пишете вы.',
        ],
        faq: [
          { q: 'Агент сам пишет ученикам?', a: 'Нет. Он готовит текст и показывает вам. Сообщение уходит только после вашего одобрения.' },
          { q: 'Это замена учителю?', a: 'Нет. Урок ведёте вы. Агент помогает ученикам не терять пройденное между уроками.' },
          { q: 'Что если ученик не хочет получать сообщения?', a: 'Его отметка сохраняется, и агент больше не готовит ему напоминаний, даже если список учеников обновится.' },
          { q: 'Нужна ли платформа курсов?', a: 'Нет. Для начала хватит таблицы с карточками. Подключение к платформе добавляем, когда будет доступ.' },
        ],
      },
      en: {
        name: 'AI tutor for schools',
        headline: 'Students repeat on time and keep what they learned',
        promise:
          'The agent takes the cards of your course, works out for each student what is due for review and drafts a reminder. You approve the text, and only then does the message reach the student.',
        result: 'students return to review on the right day, and once a week you get a report on who practised and what they forget most often',
        metaTitle: 'AI tutor for schools and courses: spaced repetition and reminders | Fir Tech',
        metaDescription:
          'The agent runs spaced repetition for each student on the cards of your course, drafts reminders for your approval and sends a weekly report. For schools and courses in Central Asia.',
        niches: [
          { id: 'language', name: 'Language courses', line: 'Words and phrases fade without review. The agent returns each word to the student on the day it starts to fade.' },
          { id: 'exam', name: 'Exam preparation', line: 'Formulas, dates, definitions. Cards follow your programme and the review is planned for each student.' },
          { id: 'school', name: 'Private schools and tutors', line: 'You teach the lesson, the agent makes sure that what was learned between lessons is not lost.' },
          { id: 'kids', name: 'Children\'s centres', line: 'The reminder can go to a parent. The child practises briefly and you see who has dropped off.' },
          { id: 'corporate', name: 'Corporate training', line: 'Rules, products, regulations. Staff review them little by little, not once a year before a check.' },
        ],
        pains: [
          {
            pain: 'A student answered well in class and a week later no longer remembers.',
            fix: 'The agent brings each card back after growing gaps, just before it is forgotten.',
          },
          {
            pain: 'You have no time to remind every student by hand.',
            fix: 'Every day you get ready texts for those who should practise. You only approve.',
          },
          {
            pain: 'You learn that a student has dropped off when they have already left the course.',
            fix: 'The weekly report shows who has not practised for a while and which topics are forgotten most often.',
          },
        ],
        does: [
          'Takes the course cards (question and answer) and the student list from a sheet or your platform.',
          'Works out for each student separately which cards are due, by the method of spaced repetition.',
          'Builds a short session for today: first what is due for review, then a few new cards.',
          'Drafts a reminder with the student\'s name. Where to practise is written by you, the agent invents nothing.',
          'Sends a message only after your approval and never writes to those who asked not to be written to.',
          'Once a week sends a report: who practised, how many answers, who dropped off, what is forgotten most often.',
        ],
        demo: {
          title: 'A student skipped her review, the agent drafts a reminder',
          lead: 'This is one minute of the agent\'s work. The example uses an invented language school and an invented student and plays by itself.',
          example: 'Example with an invented school',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Course cards · student',
              text: 'Madina learns English words on the topic Travel. She has already gone through ten cards and four of them are due for review.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Today I prepared reminders for the students who have cards waiting for review. Madina is one of them. Nothing goes to her until you approve the text.',
            },
            {
              kind: 'draft',
              label: 'Reminder to the student',
              text: 'Hello, Madina! Time for a short review at the school Lingva. Cards for today: 4. You can practise in the school chat.',
              approve: 'Approve the reminder',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The reminder is approved and sent through your channel. Madina\'s answers will appear in the weekly report.',
            },
          ],
        },
        day: [
          { time: 'Evening', text: 'The agent checks every student\'s cards and finds those with review piling up.' },
          { time: 'Right after', text: 'You see a short list and the texts. Edit what you need and approve.' },
          { time: 'After approval', text: 'Reminders go out through your channel. Those who opted out are not written to.' },
          { time: 'At practice', text: 'The student answers the cards, and the agent records the answers and sets the next date.' },
          { time: 'Once a week', text: 'A report arrives: who practised, who dropped off and which cards are forgotten most often.' },
        ],
        integrations: ['A sheet with cards and students', 'Google Sheets', 'A course platform (GetCourse, Moodle)', 'Telegram, WhatsApp Business'],
        alone: 'Keeps the cards, works out the review dates for each student, drafts the texts, records the answers and sends the report.',
        waits: 'Nothing goes to a student without your approval. The agent promises no marks or exam results and invents no links or lesson times.',
        needs: [
          'The cards of your course: question and answer. A sheet will do, we help turn lessons into cards.',
          'A list of students and the channel you already use with them.',
          'Consent of students or parents to receive reminders.',
          'A line on where and how to practise. You write it.',
        ],
        faq: [
          { q: 'Does the agent write to students by itself?', a: 'No. It drafts the text and shows it to you. The message goes out only after your approval.' },
          { q: 'Does it replace the teacher?', a: 'No. You teach the lesson. The agent helps students keep what they learned between lessons.' },
          { q: 'What if a student does not want messages?', a: 'The mark stays, and the agent drafts no more reminders for that student, even when the student list is refreshed.' },
          { q: 'Do I need a course platform?', a: 'No. A sheet with cards is enough to start. We add the platform connection when access exists.' },
        ],
      },
    },
  },
  {
    id: 'realty',
    launch: '2026-12-23',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Агент недвижимости',
        headline: 'Каждый новый объект находит своего клиента, пока вы заняты показами',
        promise:
          'Агент сверяет объекты вашего агентства с запросами покупателей и арендаторов и для каждого клиента готовит подборку из подходящих. Вы одобряете текст, и только после этого подборка уходит клиенту.',
        result: 'клиенты узнают о подходящем объекте в тот же день, а раз в неделю вы получаете отчёт и видите, под какие запросы у вас нет ни одного объекта',
        metaTitle: 'ИИ-агент для агентства недвижимости: подбор объектов под запрос клиента | Fir Tech',
        metaDescription:
          'Агент сверяет объекты агентства с запросами клиентов по району, комнатам и цене, готовит подборки на ваше одобрение и присылает недельный отчёт. Для агентств Центральной Азии.',
        niches: [
          { id: 'sale', name: 'Продажа квартир и домов', line: 'Новый объект сразу сверяется со всеми ждущими покупателями. Остаётся одобрить подборку.' },
          { id: 'rent', name: 'Долгосрочная аренда', line: 'Арендаторы ищут быстро. Подборка уходит им, пока объект ещё свободен.' },
          { id: 'new', name: 'Новостройки и застройщики', line: 'Для каждого клиента отбираются подходящие планировки и этажи из вашего списка.' },
          { id: 'solo', name: 'Частные риелторы', line: 'Вы один на всё. Агент следит за базой запросов и не даёт клиенту потеряться.' },
          { id: 'commercial', name: 'Коммерческая недвижимость', line: 'Офисы и помещения подбираются под район и бюджет арендатора.' },
        ],
        pains: [
          {
            pain: 'Появился хороший объект, а вы не вспомнили, кому он подойдёт.',
            fix: 'Агент сверяет каждый новый объект со всей базой запросов и находит клиентов, которым он подходит.',
          },
          {
            pain: 'Подборки клиентам вы собираете вручную и откладываете на потом.',
            fix: 'Каждый день у вас готовые тексты с объектами. Цены и параметры берутся из вашей базы, а не придумываются.',
          },
          {
            pain: 'Вы не видите, каких объектов вам не хватает.',
            fix: 'В недельном отчёте перечислены запросы, под которые у агентства нет ни одного объекта.',
          },
        ],
        does: [
          'Принимает объекты (продажа и аренда) и запросы клиентов из таблицы, портала или CRM.',
          'Сверяет их по простым правилам: тип сделки, район, число комнат и потолок цены. Решает код, а не догадка модели.',
          'Не предлагает клиенту дважды один и тот же объект и не пишет тем, кто попросил не писать.',
          'Готовит подборку: короткое вступление и строки объектов с параметрами и ценой из вашей базы.',
          'Отправляет подборку только после вашего одобрения, через ваш канал.',
          'Раз в неделю присылает отчёт: новые объекты, запросы, подборки и запросы без подходящих объектов.',
        ],
        demo: {
          title: 'Появился новый объект, агент находит клиента и готовит подборку',
          lead: 'Так выглядит одна минута из жизни агента. Это пример на вымышленном агентстве и вымышленной клиентке, он проигрывается сам.',
          example: 'Пример на вымышленном агентстве',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Новый объект · запрос клиента',
              text: 'В базе агентства «Дом Плюс» появилась двухкомнатная квартира в центре для аренды. У Азизы в запросе: аренда, центр, две или три комнаты, бюджет до потолка, который она назвала.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Нашёл клиента для нового объекта: Азиза. Ей этот объект ещё не показывали. Пока вы не одобрите текст, ей ничего не уйдёт.',
            },
            {
              kind: 'draft',
              label: 'Подборка клиентке',
              text: 'Здравствуйте, Азиза! В «Дом Плюс» появились варианты под ваш запрос:\n• Квартира у парка: 2-комн., 54 м², Центр. Цена из вашей базы.\nЗаписаться на просмотр можно у менеджера.',
              approve: 'Одобрить подборку',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Подборка одобрена и отправлена через ваш канал. Этот объект больше не будет предложен Азизе второй раз.',
            },
          ],
        },
        day: [
          { time: 'Утро', text: 'Агент забирает свежие объекты и новые запросы из вашей таблицы или CRM.' },
          { time: 'Следом', text: 'Сверяет их и находит клиентов, которым подходят новые объекты.' },
          { time: 'К десяти часам', text: 'Вы видите короткий список подборок. Правите текст и одобряете.' },
          { time: 'После одобрения', text: 'Подборки уходят через ваш канал. Тем, кто отказался, не пишут.' },
          { time: 'Раз в неделю', text: 'Приходит отчёт: сколько объектов и запросов, сколько подборок и каких объектов не хватает.' },
        ],
        integrations: ['Таблица с объектами и запросами', 'Google Таблицы', 'Портал объявлений агентства (Krisha.kz, OLX)', 'CRM (amoCRM, Bitrix24)', 'Telegram, WhatsApp Business'],
        alone: 'Хранит объекты и запросы, сверяет их по правилам, готовит подборки, не повторяется и присылает отчёт.',
        waits: 'Клиенту ничего не уходит без вашего одобрения. Агент не называет цену сам, не обещает сделку и не придумывает адреса, время показов и ссылки.',
        needs: [
          'Объекты агентства: тип сделки, район, комнаты, цена. Подойдёт таблица или выгрузка с портала.',
          'Запросы клиентов: что ищут, где и до какого бюджета, и как с ними связаться.',
          'Согласие клиентов получать сообщения от агентства.',
          'Строка о том, как записаться на просмотр. Её пишете вы.',
        ],
        faq: [
          { q: 'Агент сам пишет клиентам?', a: 'Нет. Он готовит подборку и показывает вам. Сообщение уходит только после вашего одобрения.' },
          { q: 'Он собирает чужие объявления?', a: 'Нет. Агент работает только с объектами вашего агентства, которые вы ему передаёте.' },
          { q: 'Откуда в подборке цена?', a: 'Из вашей базы объектов. Агент ничего не оценивает и не называет цену от себя.' },
          { q: 'Что если клиент не хочет сообщений?', a: 'Его отметка сохраняется, и агент больше не готовит ему подборок, даже если список запросов обновится.' },
        ],
      },
      en: {
        name: 'Real estate agent',
        headline: 'Every new listing finds its client while you are busy with viewings',
        promise:
          'The agent matches your agency\'s listings with the requests of buyers and tenants and drafts a selection of fitting ones for each client. You approve the text, and only then does the selection reach the client.',
        result: 'clients hear about a fitting listing the same day, and once a week you get a report and see which requests have no listing at all',
        metaTitle: 'AI agent for a real estate agency: match listings to client requests | Fir Tech',
        metaDescription:
          'The agent matches agency listings to client requests by district, rooms and price, drafts selections for your approval and sends a weekly report. For agencies in Central Asia.',
        niches: [
          { id: 'sale', name: 'Sale of flats and houses', line: 'A new listing is checked against every waiting buyer at once. You only approve the selection.' },
          { id: 'rent', name: 'Long-term rent', line: 'Tenants search fast. The selection reaches them while the listing is still free.' },
          { id: 'new', name: 'New builds and developers', line: 'For each client, fitting layouts and floors are picked from your list.' },
          { id: 'solo', name: 'Independent agents', line: 'You do everything alone. The agent watches the request base and keeps clients from slipping away.' },
          { id: 'commercial', name: 'Commercial property', line: 'Offices and premises are matched to the tenant\'s district and budget.' },
        ],
        pains: [
          {
            pain: 'A good listing appeared and you did not remember who it suits.',
            fix: 'The agent checks every new listing against the whole base of requests and finds the clients it fits.',
          },
          {
            pain: 'You build selections for clients by hand and put it off.',
            fix: 'Every day you get ready texts with listings. Prices and parameters come from your base, not from guesses.',
          },
          {
            pain: 'You cannot see which listings you are missing.',
            fix: 'The weekly report names the requests for which the agency has no listing at all.',
          },
        ],
        does: [
          'Takes listings (sale and rent) and client requests from a sheet, a portal or a CRM.',
          'Matches them by plain rules: deal type, district, number of rooms and price ceiling. Code decides, not a model\'s guess.',
          'Never offers the same listing to a client twice and never writes to those who asked not to be written to.',
          'Drafts a selection: a short opening and listing lines with parameters and price from your base.',
          'Sends the selection only after your approval, through your channel.',
          'Once a week sends a report: new listings, requests, selections and requests with no fitting listing.',
        ],
        demo: {
          title: 'A new listing appears, the agent finds a client and drafts a selection',
          lead: 'This is one minute of the agent\'s work. The example uses an invented agency and an invented client and plays by itself.',
          example: 'Example with an invented agency',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'New listing · client request',
              text: 'A two-room flat for rent in the centre appeared in the base of the agency Dom Plus. Aziza\'s request says: rent, centre, two or three rooms, a budget ceiling she named.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Found a client for the new listing: Aziza. She has not been shown this listing yet. Nothing goes to her until you approve the text.',
            },
            {
              kind: 'draft',
              label: 'Selection for the client',
              text: 'Hello, Aziza! Dom Plus has new options that fit your request:\n• Flat by the park: 2 rooms, 54 m², Centre. Price from your base.\nYou can book a viewing with the manager.',
              approve: 'Approve the selection',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The selection is approved and sent through your channel. This listing will not be offered to Aziza a second time.',
            },
          ],
        },
        day: [
          { time: 'Morning', text: 'The agent picks up fresh listings and new requests from your sheet or CRM.' },
          { time: 'Right after', text: 'Matches them and finds the clients that the new listings fit.' },
          { time: 'By ten o\'clock', text: 'You see a short list of selections. Edit the text and approve.' },
          { time: 'After approval', text: 'Selections go out through your channel. Those who opted out are not written to.' },
          { time: 'Once a week', text: 'A report arrives: how many listings and requests, how many selections and which listings are missing.' },
        ],
        integrations: ['A sheet with listings and requests', 'Google Sheets', 'The agency\'s listing portal (Krisha.kz, OLX)', 'CRM (amoCRM, Bitrix24)', 'Telegram, WhatsApp Business'],
        alone: 'Keeps listings and requests, matches them by rules, drafts selections, never repeats itself and sends the report.',
        waits: 'Nothing goes to a client without your approval. The agent does not name a price itself, promise a deal or invent addresses, viewing times or links.',
        needs: [
          'The agency\'s listings: deal type, district, rooms, price. A sheet or a portal export will do.',
          'Client requests: what they look for, where, up to what budget, and how to reach them.',
          'Consent of clients to receive messages from the agency.',
          'A line on how to book a viewing. You write it.',
        ],
        faq: [
          { q: 'Does the agent write to clients by itself?', a: 'No. It drafts the selection and shows it to you. The message goes out only after your approval.' },
          { q: 'Does it collect other people\'s ads?', a: 'No. The agent works only with your agency\'s listings that you give it.' },
          { q: 'Where does the price in a selection come from?', a: 'From your listing base. The agent values nothing and names no price of its own.' },
          { q: 'What if a client does not want messages?', a: 'The mark stays, and the agent drafts no more selections for that client, even when the request list is refreshed.' },
        ],
      },
    },
  },
  {
    id: 'dm-manager',
    launch: '2026-12-24',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Менеджер заявок в Instagram и WhatsApp',
        headline: 'Каждое сообщение в директе получает ответ, а каждая заявка попадает к вам',
        promise:
          'Агент читает личные сообщения клиентов в Instagram и WhatsApp, понимает, о чём спрашивают, и готовит ответ из ваших готовых формулировок. Вы одобряете ответ, и только после этого он уходит клиенту. Запись и заказ сразу видны вам как заявки.',
        result: 'клиенты получают ответ в том же чате, заявки не теряются среди переписок, а в недельном отчёте видно, какие вопросы задают чаще всего и на что у вас ещё нет готового ответа',
        metaTitle: 'ИИ-менеджер заявок в Instagram и WhatsApp: ответы клиентам и заявки из директа | Fir Tech',
        metaDescription:
          'Агент отвечает клиентам в Instagram и WhatsApp вашими готовыми ответами после вашего одобрения, собирает заявки на запись и заказ и напоминает тем, кто замолчал. Для бизнеса Центральной Азии.',
        niches: [
          { id: 'beauty', name: 'Салоны красоты и барбершопы', line: 'Клиенты пишут в директ про цену и запись. Каждый вопрос получает ответ, а запись становится заявкой.' },
          { id: 'clinic', name: 'Клиники и кабинеты', line: 'Вопросы про график и запись не ждут до утра. Жалобы агент не трогает и сразу передаёт вам.' },
          { id: 'shop', name: 'Магазины в соцсетях', line: 'Заказы приходят в личные сообщения. Агент собирает их в список и просит оставить телефон.' },
          { id: 'food', name: 'Кафе и домашняя кухня', line: 'Меню, график и доставка в одном чате. Ответы вы пишете один раз, дальше они повторяются сами.' },
          { id: 'courses', name: 'Курсы и студии', line: 'Родители спрашивают про занятия и расписание. Заявка на пробный урок не теряется.' },
        ],
        pains: [
          {
            pain: 'Клиент написал вечером, вы ответили на следующий день, он уже ушёл к другим.',
            fix: 'Агент готовит ответ сразу, как приходит сообщение. Вам остаётся прочитать и нажать кнопку.',
          },
          {
            pain: 'Одни и те же вопросы про цену, график и адрес вы набираете по десять раз.',
            fix: 'Вы один раз записываете свои ответы, и агент берёт их слово в слово. Цену и время он сам не придумывает.',
          },
          {
            pain: 'Заявки тонут в переписках, а замолчавших клиентов никто не вспоминает.',
            fix: 'Запись и заказ сразу приходят вам отдельной строкой. Тому, кто замолчал, агент один раз готовит напоминание.',
          },
        ],
        does: [
          'Принимает личные сообщения из Instagram и WhatsApp и не обрабатывает одно и то же сообщение дважды.',
          'Определяет тему простыми правилами: цена, запись, график, адрес, заказ, жалоба, просьба не писать. Решает код, а не догадка модели.',
          'Готовит ответ из ваших готовых формулировок. Если готового ответа нет, пишет, что менеджер ответит позже, и ничего не выдумывает.',
          'Запись и заказ оформляет как заявку, сообщает вам сразу и просит оставить телефон, если его ещё нет.',
          'Жалобу не отвечает сам: сразу показывает вам, чтобы вы ответили лично.',
          'Тем, кто написал «стоп», больше не пишет. Раз в неделю присылает отчёт с темами, на которые нужен готовый ответ.',
        ],
        demo: {
          title: 'Клиентка пишет в директ, агент готовит ответ и фиксирует заявку',
          lead: 'Так выглядит одна минута из жизни агента. Это пример на вымышленной студии и вымышленной клиентке, он проигрывается сам.',
          example: 'Пример на вымышленной студии',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Instagram · личное сообщение',
              text: 'Мадина пишет студии «Лотос»: «Здравствуйте! Хочу записаться на маникюр на завтра. Вы работаете в субботу?»',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Новая заявка: Мадина, тема «запись». Телефона в сообщении нет, поэтому в ответ я добавил просьбу его оставить. Пока вы не одобрите текст, ей ничего не уйдёт.',
            },
            {
              kind: 'draft',
              label: 'Ответ клиентке',
              text: 'Здравствуйте, Мадина! Это «Лотос». Записью занимается менеджер, он подтвердит время.\nОставьте, пожалуйста, номер телефона.',
              approve: 'Одобрить ответ',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Ответ одобрен и отправлен в тот же чат. Если Мадина не напишет в течение суток, я подготовлю одно напоминание и покажу его вам.',
            },
          ],
        },
        day: [
          { time: 'В течение дня', text: 'Сообщения из директа приходят агенту. Он определяет тему и готовит ответ.' },
          { time: 'Сразу', text: 'Заявки на запись и заказ приходят вам отдельной строкой, жалобы показываются без черновика.' },
          { time: 'Когда вам удобно', text: 'Вы читаете ответы, правите и одобряете. Одобренное уходит в тот же чат.' },
          { time: 'Утром', text: 'Агент готовит по одному напоминанию тем заявкам, которые замолчали после ответа.' },
          { time: 'Раз в неделю', text: 'Приходит отчёт: сколько сообщений и заявок, сколько ответов отправлено и каких готовых ответов не хватает.' },
        ],
        integrations: ['Instagram Direct (бизнес-аккаунт)', 'WhatsApp Business', 'Ручной ввод сообщений', 'Telegram (одобрение владельцем)'],
        alone: 'Принимает сообщения, определяет тему по правилам, готовит ответы из ваших формулировок, фиксирует заявки, напоминает и присылает отчёт.',
        waits: 'Клиенту ничего не уходит без вашего одобрения. Агент сам не называет цену, не обещает время записи и наличие и не отвечает на жалобы.',
        needs: [
          'Бизнес-аккаунт Instagram или номер WhatsApp Business, к которому есть доступ.',
          'Ваши готовые ответы на частые вопросы: график, адрес, как записаться, цены.',
          'Строка, которая просит клиента оставить телефон.',
          'Согласие клиентов на сообщения и соблюдение правил площадок.',
        ],
        faq: [
          { q: 'Агент сам отвечает клиентам?', a: 'Нет. Он готовит ответ и показывает вам. Сообщение уходит только после вашего одобрения.' },
          { q: 'Откуда в ответе цена и время?', a: 'Только из ваших готовых ответов. Если ответа нет, агент пишет, что менеджер ответит позже.' },
          { q: 'Что с жалобами и недовольными клиентами?', a: 'Агент не отвечает на них сам. Вы сразу получаете сигнал и отвечаете лично.' },
          { q: 'Хранятся ли тексты переписки?', a: 'Нет. Агент помнит только тему, время и контакт ветки, чтобы не дублировать ответы и не писать тем, кто попросил остановиться.' },
        ],
      },
      en: {
        name: 'Instagram and WhatsApp enquiry manager',
        headline: 'Every direct message gets a reply, and every enquiry reaches you',
        promise:
          'The agent reads clients\' private messages on Instagram and WhatsApp, understands what they ask and drafts a reply from your own ready answers. You approve the reply, and only then does it reach the client. Bookings and orders show up for you at once as enquiries.',
        result: 'clients get a reply in the same chat, enquiries do not get lost among conversations, and the weekly report shows which questions come up most and which ones you have no ready answer for yet',
        metaTitle: 'AI enquiry manager for Instagram and WhatsApp: client replies and leads from DMs | Fir Tech',
        metaDescription:
          'The agent answers clients on Instagram and WhatsApp with your ready answers after your approval, collects booking and order enquiries and nudges those who went quiet. For businesses in Central Asia.',
        niches: [
          { id: 'beauty', name: 'Beauty salons and barbershops', line: 'Clients message about price and booking. Every question gets a reply and a booking becomes an enquiry.' },
          { id: 'clinic', name: 'Clinics and practices', line: 'Questions about hours and booking do not wait until morning. The agent leaves complaints alone and passes them to you.' },
          { id: 'shop', name: 'Shops on social media', line: 'Orders arrive in private messages. The agent gathers them into a list and asks for a phone number.' },
          { id: 'food', name: 'Cafes and home kitchens', line: 'Menu, hours and delivery in one chat. You write the answers once and they repeat by themselves.' },
          { id: 'courses', name: 'Courses and studios', line: 'Parents ask about classes and the schedule. A trial class request does not get lost.' },
        ],
        pains: [
          {
            pain: 'A client wrote in the evening, you replied the next day, and they had already gone elsewhere.',
            fix: 'The agent drafts a reply as soon as the message arrives. You only read it and press a button.',
          },
          {
            pain: 'You type the same questions about price, hours and address ten times over.',
            fix: 'You write your answers once and the agent uses them word for word. It never invents a price or a time.',
          },
          {
            pain: 'Enquiries drown in conversations and nobody remembers the clients who went quiet.',
            fix: 'Bookings and orders reach you as a separate line. For one who went quiet, the agent drafts a single reminder.',
          },
        ],
        does: [
          'Takes private messages from Instagram and WhatsApp and never handles the same message twice.',
          'Finds the topic by plain rules: price, booking, hours, address, order, complaint, a request to stop. Code decides, not a model\'s guess.',
          'Drafts a reply from your own ready wording. When there is no ready answer, it says a manager will reply later and invents nothing.',
          'Turns a booking or an order into an enquiry, tells you at once and asks for a phone number if there is none yet.',
          'Does not answer a complaint itself: it shows it to you right away so you reply in person.',
          'Never writes to those who said "stop". Once a week sends a report with the topics that need a ready answer.',
        ],
        demo: {
          title: 'A client writes in direct messages, the agent drafts a reply and records the enquiry',
          lead: 'This is one minute of the agent\'s work. The example uses an invented studio and an invented client and plays by itself.',
          example: 'Example with an invented studio',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Instagram · private message',
              text: 'Madina writes to the studio Lotus: "Hello! I would like to book a manicure for tomorrow. Are you open on Saturday?"',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'New enquiry: Madina, topic "booking". There is no phone number in the message, so I added a request to leave one. Nothing goes to her until you approve the text.',
            },
            {
              kind: 'draft',
              label: 'Reply to the client',
              text: 'Hello, Madina! This is Lotus. A manager handles bookings and will confirm the time.\nPlease leave your phone number.',
              approve: 'Approve the reply',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The reply is approved and sent to the same chat. If Madina does not write within a day, I will draft one reminder and show it to you.',
            },
          ],
        },
        day: [
          { time: 'During the day', text: 'Direct messages reach the agent. It finds the topic and drafts a reply.' },
          { time: 'At once', text: 'Booking and order enquiries reach you as a separate line, complaints are shown without a draft.' },
          { time: 'When it suits you', text: 'You read the replies, edit and approve. What you approve goes to the same chat.' },
          { time: 'In the morning', text: 'The agent drafts one reminder each for enquiries that went quiet after a reply.' },
          { time: 'Once a week', text: 'A report arrives: how many messages and enquiries, how many replies were sent and which ready answers are missing.' },
        ],
        integrations: ['Instagram Direct (business account)', 'WhatsApp Business', 'Manual message entry', 'Telegram (owner approval)'],
        alone: 'Takes messages, finds the topic by rules, drafts replies from your wording, records enquiries, nudges and sends the report.',
        waits: 'Nothing goes to a client without your approval. The agent does not name a price itself, promise a booking time or availability, or answer complaints.',
        needs: [
          'An Instagram business account or a WhatsApp Business number that you can give access to.',
          'Your ready answers to frequent questions: hours, address, how to book, prices.',
          'A line that asks the client to leave a phone number.',
          'Client consent to messages and respect for the platforms\' rules.',
        ],
        faq: [
          { q: 'Does the agent answer clients by itself?', a: 'No. It drafts the reply and shows it to you. The message goes out only after your approval.' },
          { q: 'Where do the price and the time in a reply come from?', a: 'Only from your ready answers. When there is none, the agent says a manager will reply later.' },
          { q: 'What about complaints and unhappy clients?', a: 'The agent does not answer them itself. You get a signal at once and reply in person.' },
          { q: 'Are the conversation texts stored?', a: 'No. The agent remembers only the topic, the time and the contact of the thread, so it does not duplicate replies or write to those who asked to stop.' },
        ],
      },
    },
  },
  {
    id: 'sales-analyst',
    launch: '2026-12-25',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Аналитик продаж',
        headline: 'Каждую неделю вы видите, где продажи растут, а где буксуют',
        promise:
          'Агент читает вашу таблицу продаж или выгрузку из CRM и раз в неделю присылает короткий отчёт: выручка, средний чек, лучшие товары, менеджеры и каналы. Если выручка заметно упала, он говорит об этом сразу. Все цифры считает код, а не модель.',
        result: 'вы начинаете неделю с понятной картины продаж, замечаете падение раньше, чем увидите его в кассе, и знаете, какие сделки застряли',
        metaTitle: 'ИИ-аналитик продаж: недельный отчёт и сигнал о падении выручки | Fir Tech',
        metaDescription:
          'Агент читает таблицу продаж или CRM, считает выручку, средний чек, товары, менеджеров и каналы, присылает недельный отчёт и предупреждает о падении. Для бизнеса Центральной Азии.',
        niches: [
          { id: 'shop', name: 'Магазины и опт', line: 'Видно, какие товары дают выручку, а какие лежат. Отчёт приходит в понедельник, а не раз в квартал.' },
          { id: 'services', name: 'Салоны, клиники, студии', line: 'Сравнение недели с прошлой по услугам и мастерам. Агент не обсуждает клиентов, он видит только суммы.' },
          { id: 'b2b', name: 'Компании с отделом продаж', line: 'Менеджеры, каналы и зависшие сделки в одном отчёте, без ручной сводки в таблице.' },
          { id: 'auto', name: 'Автосервисы и дилеры', line: 'Какие виды работ приносят деньги и откуда приходят клиенты. Решения по цифрам, а не по ощущению.' },
          { id: 'courses', name: 'Курсы и школы', line: 'Сколько заявок дошло до оплаты и какой канал приводит тех, кто платит.' },
        ],
        pains: [
          {
            pain: 'Цифры по продажам вы собираете вручную раз в месяц, и к тому времени уже поздно что-то менять.',
            fix: 'Агент считает неделю сам и присылает отчёт в одно и то же время. Вы читаете его за пару минут.',
          },
          {
            pain: 'Выручка просела, а вы заметили это только в конце месяца.',
            fix: 'Каждый день агент сравнивает последнюю неделю с предыдущей. Если падение больше вашего порога, вы получаете одно сообщение.',
          },
          {
            pain: 'Непонятно, что именно приносит деньги: товар, менеджер или канал, а часть сделок висит месяцами.',
            fix: 'В отчёте рядом стоят товары, менеджеры и каналы, а сделки в работе дольше вашего срока выделены отдельной строкой.',
          },
        ],
        does: [
          'Читает таблицу продаж или выгрузку CRM и не считает одну и ту же сделку дважды. Если статус сделки изменился, запись обновляется.',
          'Считает выручку, число выигранных и проигранных сделок, средний чек и долю выигранных. Считает код, модель цифр не называет.',
          'Сравнивает неделю с предыдущей и показывает лучшие товары, менеджеров и каналы.',
          'Замечает зависимость от одного товара или канала и сделки, которые слишком долго остаются в работе.',
          'При заметном падении выручки присылает один сигнал в неделю. Причину не угадывает, а предлагает посмотреть отчёт.',
          'Итоги для команды готовит без рейтинга людей и отправляет только после вашего одобрения.',
        ],
        demo: {
          title: 'Агент замечает просадку и готовит итоги для команды',
          lead: 'Так выглядит один понедельник. Это пример на вымышленном магазине, он проигрывается сам.',
          example: 'Пример на вымышленном магазине',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Таблица продаж · обновлена',
              text: 'В таблице магазина «Тандыр» за неделю добавлены новые сделки. Агент прочитал только даты, суммы, товары, менеджеров и каналы.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Выручка за неделю ниже прошлой. Больше всего просели сладости, а почти вся выручка пришла из одного канала. Причину я не знаю, смотрите отчёт. Итоги для команды готовы, без вашего одобрения они не уйдут.',
            },
            {
              kind: 'draft',
              label: 'Итоги недели для команды',
              text: 'Итоги недели, «Тандыр»\nВыручка за неделю посчитана, выигранных сделок меньше, чем неделей раньше.\nЛучше всего шёл товар: специи.',
              approve: 'Одобрить итоги',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Итоги одобрены и отправлены в чат команды. В следующий понедельник я сравню новую неделю с этой.',
            },
          ],
        },
        day: [
          { time: 'В течение недели', text: 'Новые сделки попадают в таблицу или CRM, агент читает их и обновляет изменившиеся.' },
          { time: 'Каждое утро', text: 'Агент сравнивает последнюю неделю с предыдущей. Если падение больше порога, вы получаете сигнал, не чаще раза в неделю.' },
          { time: 'В понедельник', text: 'Приходит отчёт: выручка, средний чек, товары, менеджеры, каналы и зависшие сделки.' },
          { time: 'Когда вам удобно', text: 'Вы читаете итоги для команды, правите и одобряете. Одобренное уходит в чат продаж.' },
        ],
        integrations: ['Google Sheets', 'Bitrix24', 'amoCRM', 'Вставка таблицы вручную', 'Telegram (отчёт и одобрение владельцем)'],
        alone: 'Читает сделки, считает показатели, сравнивает недели, замечает просадки и присылает отчёт вам.',
        waits: 'Команде ничего не уходит без вашего одобрения. Агент не угадывает причины, не прогнозирует и не обещает рост, он показывает, что уже произошло.',
        needs: [
          'Таблица продаж или доступ к CRM только на чтение: номер сделки, дата, сумма, товар, менеджер, канал, статус.',
          'Ваше правило, какой статус считается выигранной, проигранной и открытой сделкой.',
          'Порог падения выручки, о котором нужно предупреждать, и срок, после которого сделка считается зависшей.',
          'Чат команды продаж, если нужны итоги для команды.',
        ],
        faq: [
          { q: 'Агент видит моих клиентов?', a: 'Нет. Ему нужны только суммы, даты, товары, менеджеры и каналы. Имена и контакты клиентов он не хранит.' },
          { q: 'Откуда в отчёте цифры?', a: 'Из вашей таблицы или CRM, считает их код. Модель только добавляет короткую фразу без цифр, а без неё отчёт работает так же.' },
          { q: 'Агент сам пишет менеджерам?', a: 'Нет. Отчёт получаете вы. Итоги для команды уходят только после вашего одобрения и без рейтинга людей.' },
          { q: 'Он подскажет, почему упали продажи?', a: 'Нет. Агент показывает, что изменилось и где, а выводы остаются за вами.' },
        ],
      },
      en: {
        name: 'Sales analyst',
        headline: 'Every week you see where sales grow and where they stall',
        promise:
          'The agent reads your sales sheet or a CRM export and sends a short report once a week: revenue, average check, best products, managers and channels. If revenue drops noticeably, it tells you at once. Every figure is counted by code, not by a model.',
        result: 'you start the week with a clear picture of sales, notice a drop before it shows in the till, and know which deals have stalled',
        metaTitle: 'AI sales analyst: weekly report and an alert when revenue drops | Fir Tech',
        metaDescription:
          'The agent reads your sales sheet or CRM, counts revenue, average check, products, managers and channels, sends a weekly report and warns about a drop. For businesses in Central Asia.',
        niches: [
          { id: 'shop', name: 'Shops and wholesale', line: 'You see which products bring revenue and which sit on the shelf. The report arrives on Monday, not once a quarter.' },
          { id: 'services', name: 'Salons, clinics, studios', line: 'This week against last week by service and by master. The agent does not discuss clients, it sees only amounts.' },
          { id: 'b2b', name: 'Companies with a sales team', line: 'Managers, channels and stalled deals in one report, without a manual summary in a sheet.' },
          { id: 'auto', name: 'Car services and dealers', line: 'Which kinds of work bring money and where clients come from. Decisions by figures, not by feeling.' },
          { id: 'courses', name: 'Courses and schools', line: 'How many enquiries reached payment and which channel brings the ones who pay.' },
        ],
        pains: [
          {
            pain: 'You collect sales figures by hand once a month, and by then it is too late to change anything.',
            fix: 'The agent counts the week itself and sends the report at the same time. You read it in a couple of minutes.',
          },
          {
            pain: 'Revenue dipped and you noticed only at the end of the month.',
            fix: 'Every day the agent compares the last week with the one before. If the drop is bigger than your threshold, you get one message.',
          },
          {
            pain: 'It is unclear what brings the money: a product, a manager or a channel, and some deals hang for months.',
            fix: 'The report puts products, managers and channels side by side, and deals open longer than your limit get a line of their own.',
          },
        ],
        does: [
          'Reads a sales sheet or a CRM export and never counts the same deal twice. When a deal changes status, the record is updated.',
          'Counts revenue, won and lost deals, average check and the share of won deals. Code counts, the model never names a figure.',
          'Compares the week with the previous one and shows the best products, managers and channels.',
          'Notices dependence on one product or channel and deals that stay open too long.',
          'On a noticeable drop in revenue it sends one alert a week. It does not guess the cause and points you to the report.',
          'Prepares a digest for the team without ranking people and sends it only after your approval.',
        ],
        demo: {
          title: 'The agent notices a dip and prepares a digest for the team',
          lead: 'This is one Monday. The example uses an invented shop and plays by itself.',
          example: 'Example with an invented shop',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Sales sheet · updated',
              text: 'New deals were added to the sheet of the shop Tandyr for the week. The agent read only dates, amounts, products, managers and channels.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Revenue for the week is below last week. Sweets dipped the most, and almost all revenue came from one channel. I do not know the cause, see the report. A digest for the team is ready, it will not go out without your approval.',
            },
            {
              kind: 'draft',
              label: 'Weekly digest for the team',
              text: 'Weekly digest, Tandyr\nRevenue for the week is counted, there are fewer won deals than the week before.\nBest seller: spices.',
              approve: 'Approve the digest',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The digest is approved and sent to the team chat. Next Monday I will compare the new week with this one.',
            },
          ],
        },
        day: [
          { time: 'During the week', text: 'New deals land in the sheet or the CRM, the agent reads them and updates the ones that changed.' },
          { time: 'Every morning', text: 'The agent compares the last week with the previous one. If the drop is over the threshold, you get an alert, at most once a week.' },
          { time: 'On Monday', text: 'The report arrives: revenue, average check, products, managers, channels and stalled deals.' },
          { time: 'When it suits you', text: 'You read the digest for the team, edit and approve. What you approve goes to the sales chat.' },
        ],
        integrations: ['Google Sheets', 'Bitrix24', 'amoCRM', 'Manual table paste', 'Telegram (report and owner approval)'],
        alone: 'Reads deals, counts the figures, compares weeks, notices dips and sends the report to you.',
        waits: 'Nothing goes to the team without your approval. The agent does not guess causes, forecast or promise growth, it shows what has already happened.',
        needs: [
          'A sales sheet or read-only access to a CRM: deal number, date, amount, product, manager, channel, status.',
          'Your rule for which status counts as a won, lost and open deal.',
          'The revenue drop threshold you want to be warned about and the number of days after which a deal counts as stalled.',
          'A sales team chat, if you want a digest for the team.',
        ],
        faq: [
          { q: 'Does the agent see my clients?', a: 'No. It needs only amounts, dates, products, managers and channels. It does not store client names or contacts.' },
          { q: 'Where do the figures in the report come from?', a: 'From your sheet or CRM, and code counts them. The model only adds a short line without figures, and the report works the same without it.' },
          { q: 'Does the agent write to managers itself?', a: 'No. You receive the report. The digest for the team goes out only after your approval and without ranking people.' },
          { q: 'Will it tell me why sales fell?', a: 'No. The agent shows what changed and where, and the conclusions stay with you.' },
        ],
      },
    },
  },
  {
    id: 'client-search',
    launch: '2026-12-26',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Поиск клиентов',
        headline: 'Каждое утро вы получаете список компаний, которым можно предложить свою услугу',
        promise:
          'Вы говорите, кого ищете: сфера, город, слова-признаки. Агент собирает публичные карточки компаний из справочников, отсеивает лишнее по вашим правилам и присылает короткий список лучших. К каждой компании готово первое сообщение. Оно уходит только после вашей кнопки.',
        result: 'у вас каждый день есть свежий список подходящих компаний и готовые первые сообщения, а рутину поиска и переписывания вы больше не делаете сами',
        metaTitle: 'ИИ-агент поиска клиентов: список подходящих компаний и первое сообщение | Fir Tech',
        metaDescription:
          'Агент ищет компании по вашей сфере и городу в публичных справочниках, оценивает их по вашим правилам, присылает список и готовит первое сообщение. Отправка только после одобрения.',
        niches: [
          { id: 'agency', name: 'Студии и агентства', line: 'Сайты, реклама, дизайн. Агент находит компании вашей целевой сферы, у которых нет сайта или страницы в сети.' },
          { id: 'supply', name: 'Оптовики и поставщики', line: 'Магазины и кафе в нужном городе, которые могут стать вашими покупателями. Список обновляется каждый день.' },
          { id: 'b2b', name: 'Услуги для бизнеса', line: 'Бухгалтерия, юристы, охрана, обучение. Вы задаёте сферу, агент находит компании и не трогает ваших конкурентов.' },
          { id: 'equipment', name: 'Оборудование и материалы', line: 'Салоны, клиники, мастерские. Ключевые слова из карточки помогают выбрать тех, кому ваш товар нужен.' },
          { id: 'solo', name: 'Частные специалисты', line: 'Вы один и не успеваете искать. Агент берёт поиск на себя, а решение о каждом письме остаётся за вами.' },
        ],
        pains: [
          {
            pain: 'Искать новых клиентов вручную долго: открываете справочники, копируете контакты и забываете, кому уже писали.',
            fix: 'Агент собирает карточки сам и не хранит одну компанию дважды, даже если она есть в двух справочниках.',
          },
          {
            pain: 'В списке много случайных компаний: чужая сфера, сети, ваши конкуренты.',
            fix: 'Каждую компанию оценивают ваши правила: сфера, город, ключевые слова и слова-исключения. Вам приходят только те, что выше вашего порога.',
          },
          {
            pain: 'Писать незнакомым неловко и долго, а шаблонное сообщение выглядит как спам.',
            fix: 'Первое сообщение готово: ваше предложение дословно, одна вежливая фраза о причине письма и просьба сказать, если неинтересно. Вы читаете и одобряете.',
          },
        ],
        does: [
          'Берёт публичные карточки компаний из справочников или из списка, который вы вставляете сами: название, сфера, город, публичный контакт.',
          'Не хранит одну компанию дважды: тот же контакт из другого справочника считается повтором.',
          'Оценивает подходящие компании по вашим правилам: сфера, город, ключевые слова. Оценку считает код, а не модель.',
          'Исключает компании по вашим словам, например сети и конкурентов.',
          'Раз в день присылает список лучших в пределах вашего суточного лимита.',
          'Готовит первое сообщение с вашим предложением дословно и строкой «если неинтересно, напишите». Отправляет только после одобрения.',
          'Если компания просит не писать, закрывает её навсегда. Дожимов и повторных писем нет.',
        ],
        demo: {
          title: 'Агент находит компанию и готовит первое сообщение',
          lead: 'Так выглядит один день. Это пример на вымышленной студии сайтов, он проигрывается сам.',
          example: 'Пример на вымышленной студии',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Справочник · карточка компании',
              text: 'Салон красоты «Роза», Душанбе. В карточке есть публичный аккаунт в Telegram, но нет сайта. Агент прочитал только то, что салон показывает сам.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'На сегодня одна подходящая компания: салон «Роза». Подходит по сфере и городу, есть публичный контакт, сайта нет. Первое сообщение готово, без вашей кнопки оно не уйдёт.',
            },
            {
              kind: 'draft',
              label: 'Первое сообщение · салон «Роза»',
              text: 'Здравствуйте! Это Студия Лотос. Пишем компаниям вашей сферы в Душанбе. Делаем сайты и запись через Telegram для салонов. Если неинтересно, просто напишите, и мы больше не побеспокоим.',
              approve: 'Одобрить сообщение',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Сообщение одобрено и отправлено. Если салон попросит не писать, я закрою карточку навсегда.',
            },
          ],
        },
        day: [
          { time: 'В течение дня', text: 'Новые карточки попадают из справочников или из вашего списка. Агент оценивает их и убирает повторы.' },
          { time: 'Каждое утро', text: 'Вам приходит список лучших компаний, не больше вашего суточного лимита. К каждой готово первое сообщение.' },
          { time: 'Когда вам удобно', text: 'Вы читаете сообщения, правите и одобряете. Одобренное уходит в нужный канал.' },
          { time: 'В понедельник', text: 'Короткий итог недели: сколько найдено, сколько отправлено, сколько ответило и сколько попросило не писать.' },
        ],
        integrations: ['2ГИС', 'Google Карты', 'Instagram (публичные профили)', 'Вставка списка вручную', 'Telegram (список и одобрение владельцем)'],
        alone: 'Собирает карточки, убирает повторы, оценивает по вашим правилам и присылает список с готовыми сообщениями.',
        waits: 'Ни одно сообщение не уходит без вашей кнопки. Агент не пишет второй раз, не дожимает и не обещает результат, а компании, которые просили не писать, больше не получают ничего.',
        needs: [
          'Кого вы ищете: сфера, город, слова-признаки и слова-исключения.',
          'Одно-два предложения о том, что вы предлагаете. Агент вставит их в сообщение дословно.',
          'Доступ к справочнику или список компаний, который вы вставляете сами. Только публичные данные.',
          'Канал отправки: ваш аккаунт или номер, либо вы отправляете одобренный текст сами.',
          'Суточный лимит сообщений, который вам комфортен.',
        ],
        faq: [
          { q: 'Откуда агент берёт компании?', a: 'Из публичных карточек справочников, если у вас есть разрешённый доступ, или из списка, который вы вставляете сами. Закрытые данные он не берёт.' },
          { q: 'Агент пишет незнакомым сам?', a: 'Нет. Каждое первое сообщение вы читаете и одобряете. Без вашей кнопки ничего не уходит, и автоматический режим не включается.' },
          { q: 'А если компания не хочет получать сообщения?', a: 'Достаточно сказать об этом. Агент закрывает компанию по контакту навсегда, даже если сообщение уже было подготовлено.' },
          { q: 'Он обещает клиентам результат?', a: 'Нет. В сообщении ваше предложение дословно и вежливая вводная фраза без обещаний, скидок и сравнений.' },
        ],
      },
      en: {
        name: 'Client search',
        headline: 'Every morning you get a list of companies you can offer your service to',
        promise:
          'You say who you are looking for: field, city, signal words. The agent collects public company listings from directories, drops what does not fit by your rules and sends a short list of the best. A first message is ready for each company. It goes out only after your button.',
        result: 'you have a fresh list of suitable companies and ready first messages every day, and you no longer do the routine of searching and rewriting yourself',
        metaTitle: 'AI client search agent: a list of suitable companies and a first message | Fir Tech',
        metaDescription:
          'The agent looks for companies in your field and city in public directories, rates them by your rules, sends a list and prepares a first message. Sending only after your approval.',
        niches: [
          { id: 'agency', name: 'Studios and agencies', line: 'Websites, advertising, design. The agent finds companies in your target field that have no website or online page.' },
          { id: 'supply', name: 'Wholesalers and suppliers', line: 'Shops and cafes in the right city that could become your buyers. The list is refreshed every day.' },
          { id: 'b2b', name: 'Services for business', line: 'Accounting, law, security, training. You set the field, the agent finds companies and leaves your competitors alone.' },
          { id: 'equipment', name: 'Equipment and materials', line: 'Salons, clinics, workshops. Keywords from the listing help pick those who need your goods.' },
          { id: 'solo', name: 'Independent specialists', line: 'You are alone and have no time to search. The agent takes the search over, and the decision on every message stays with you.' },
        ],
        pains: [
          {
            pain: 'Looking for new clients by hand takes long: you open directories, copy contacts and forget whom you already wrote to.',
            fix: 'The agent collects listings itself and never keeps one company twice, even if it appears in two directories.',
          },
          {
            pain: 'The list is full of random companies: another field, chains, your competitors.',
            fix: 'Every company is rated by your rules: field, city, keywords and exclusion words. You get only those above your threshold.',
          },
          {
            pain: 'Writing to strangers is awkward and slow, and a template message looks like spam.',
            fix: 'The first message is ready: your offer word for word, one polite line on why you write and a request to tell you if it is not relevant. You read and approve.',
          },
        ],
        does: [
          'Takes public company listings from directories or from a list you paste yourself: name, field, city, public contact.',
          'Never keeps a company twice: the same contact from another directory counts as a repeat.',
          'Rates suitable companies by your rules: field, city, keywords. Code counts the rating, not a model.',
          'Excludes companies by your words, for example chains and competitors.',
          'Sends the best list once a day within your daily limit.',
          'Prepares a first message with your offer word for word and a line «if it is not relevant, tell us». Sends only after approval.',
          'If a company asks not to be written to, closes it for good. There are no follow-ups and no repeat messages.',
        ],
        demo: {
          title: 'The agent finds a company and prepares a first message',
          lead: 'This is one day. The example uses an invented website studio and plays by itself.',
          example: 'Example with an invented studio',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Directory · company listing',
              text: 'Beauty salon Roza, Dushanbe. The listing shows a public Telegram account but no website. The agent read only what the salon shows itself.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'One suitable company for today: salon Roza. It fits the field and the city, has a public contact and no website. The first message is ready, it will not go out without your button.',
            },
            {
              kind: 'draft',
              label: 'First message · salon Roza',
              text: 'Hello! This is Lotus Studio. We are writing to companies in your field in Dushanbe. We build websites and Telegram booking for salons. If it is not relevant, just tell us and we will not write again.',
              approve: 'Approve the message',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The message is approved and sent. If the salon asks not to be written to, I will close the card for good.',
            },
          ],
        },
        day: [
          { time: 'During the day', text: 'New listings arrive from directories or from your list. The agent rates them and removes repeats.' },
          { time: 'Every morning', text: 'You get a list of the best companies, no more than your daily limit. A first message is ready for each.' },
          { time: 'When it suits you', text: 'You read the messages, edit and approve. What you approve goes to the right channel.' },
          { time: 'On Monday', text: 'A short weekly summary: how many were found, how many sent, how many replied and how many asked not to be written to.' },
        ],
        integrations: ['2GIS', 'Google Maps', 'Instagram (public profiles)', 'Manual list paste', 'Telegram (list and owner approval)'],
        alone: 'Collects listings, removes repeats, rates them by your rules and sends a list with ready messages.',
        waits: 'No message goes out without your button. The agent never writes twice, never chases and never promises a result, and companies that asked not to be written to receive nothing more.',
        needs: [
          'Whom you are looking for: field, city, signal words and exclusion words.',
          'One or two sentences on what you offer. The agent inserts them into the message word for word.',
          'Access to a directory, or a list of companies you paste yourself. Public data only.',
          'A sending channel: your account or number, or you send the approved text yourself.',
          'A daily message limit you are comfortable with.',
        ],
        faq: [
          { q: 'Where does the agent get companies?', a: 'From public directory listings, if you have permitted access, or from a list you paste yourself. It does not take closed data.' },
          { q: 'Does the agent write to strangers by itself?', a: 'No. You read and approve every first message. Nothing goes out without your button, and the automatic mode is never switched on.' },
          { q: 'What if a company does not want messages?', a: 'It is enough to say so. The agent closes the company by contact for good, even if a message was already prepared.' },
          { q: 'Does it promise results to the companies?', a: 'No. The message holds your offer word for word and a polite opening line without promises, discounts or comparisons.' },
        ],
      },
    },
  },
  {
    id: 'blog-seo',
    launch: '2026-12-27',
    dept: 'marketing',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Автопилот блога и SEO',
        headline: 'Каждую неделю в вашем блоге появляются статьи, которые отвечают на вопросы ваших клиентов',
        promise:
          'Вы даёте поисковые фразы, по которым хотите быть найдены, и несколько фактов о своём деле. Агент пишет черновик статьи только на этих фактах, проверяет её по правилам поиска и присылает вам. Статья выходит на сайт только после вашей кнопки.',
        result: 'ваш блог живёт без вашего участия в рутине: темы разобраны, черновики готовы и проверены, а вам остаётся прочитать и одобрить',
        metaTitle: 'ИИ-агент блога и SEO: статьи по вашим фразам с одобрением владельца | Fir Tech',
        metaDescription:
          'Агент пишет статьи для блога по вашим поисковым фразам и фактам, проверяет заголовок, описание и структуру, присылает на одобрение и публикует только после вашей кнопки.',
        niches: [
          { id: 'clinic', name: 'Клиники и салоны', line: 'Люди ищут, как подготовиться к визиту и чем отличаются услуги. Агент отвечает на это вашими словами и вашими фактами.' },
          { id: 'auto', name: 'Автосервисы', line: 'Вопросы про замену масла, шины и техосмотр ищут круглый год. Статья отвечает один раз и работает долго.' },
          { id: 'school', name: 'Курсы и школы', line: 'Родители и взрослые учащиеся сравнивают программы. Статьи помогают им разобраться до звонка вам.' },
          { id: 'shop', name: 'Магазины', line: 'Как выбрать, как ухаживать, чем заменить. Такие статьи приводят людей, которые ещё не знают вашего названия.' },
          { id: 'b2b', name: 'Услуги для бизнеса', line: 'Бухгалтерия, юристы, доставка. Понятная статья показывает, что вы разбираетесь, ещё до первого разговора.' },
        ],
        pains: [
          {
            pain: 'Блог заводят, пишут две статьи и бросают: нет времени, не знаете, о чём писать.',
            fix: 'Вы вставляете список фраз один раз. Агент берёт их по очереди и каждую неделю готовит черновики сам, в пределах вашего лимита.',
          },
          {
            pain: 'Статьи, написанные нейросетью без контроля, полны выдуманных цифр и обещаний.',
            fix: 'Агент пользуется только вашими фактами. Код проверяет, что в тексте нет чужих цифр, ссылок, обещаний и ваших стоп-слов.',
          },
          {
            pain: 'Нужно думать о заголовках, описаниях и структуре, чтобы поиск вас понял.',
            fix: 'Код проверяет ключевую фразу в заголовке и первом абзаце, длину заголовка и описания, подзаголовки и объём. Что не прошло, помечено в карточке.',
          },
        ],
        does: [
          'Принимает список поисковых фраз с пометками, например «для кого» или «что упомянуть». Повторную фразу не хранит.',
          'Раз в неделю берёт следующие фразы из очереди, не больше вашего лимита статей в неделю.',
          'Пишет черновик только на фактах, которые вы разрешили, простыми словами, без цен и обещаний.',
          'Строит заголовок и описание страницы сам, а не отдаёт их на волю модели.',
          'Проверяет статью по правилам: ключевая фраза, длина, подзаголовки, чужие цифры, ссылки, стоп-слова.',
          'Присылает статью на одобрение вместе с итогом проверки. Правки вы вносите в той же карточке.',
          'После кнопки отправляет именно ваш текст на сайт. Раз в неделю присылает короткий итог.',
        ],
        demo: {
          title: 'Агент готовит статью по фразе владельца',
          lead: 'Так выглядит одна неделя. Это пример на вымышленном автосервисе, он проигрывается сам.',
          example: 'Пример на вымышленном автосервисе',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Очередь тем · автосервис «Мотор»',
              text: 'В списке владельца фраза «как понять, что пора менять масло». Пометка: пишем для обычных водителей, без сложных терминов.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Статья по фразе «как понять, что пора менять масло» готова. Проверка пройдена: фраза в заголовке и первом абзаце, три подзаголовка, чужих цифр нет. Без вашей кнопки она не выйдет.',
            },
            {
              kind: 'draft',
              label: 'Статья · блог автосервиса «Мотор»',
              text: 'Как понять, что пора менять масло. Многие водители узнают об этом слишком поздно, поэтому мы собрали признаки в одном месте. Подзаголовки: «На что смотреть», «Что мы проверяем при визите», «Как записаться». Факты взяты только из вашего списка.',
              approve: 'Одобрить статью',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Статья одобрена и отправлена на сайт. Следующая фраза из очереди будет в понедельник.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы вставляете список фраз и факты о своём деле. Это основа для всех будущих статей.' },
          { time: 'В понедельник', text: 'Агент берёт следующие фразы, пишет черновики, проверяет их и присылает вам с итогом проверки.' },
          { time: 'Когда вам удобно', text: 'Вы читаете, правите и одобряете. Одобренный текст уходит на сайт.' },
          { time: 'В пятницу', text: 'Короткий итог недели: сколько статей вышло, сколько ждёт вашего решения и сколько фраз осталось в очереди.' },
        ],
        integrations: ['WordPress', 'Tilda', 'Google Search Console', 'Яндекс Вебмастер', 'Telegraph и Telegram-канал', 'Telegram (черновики и одобрение владельцем)'],
        alone: 'Берёт фразы по очереди, пишет черновики на ваших фактах, проверяет их и присылает на одобрение.',
        waits: 'Ничего не выходит на сайт без вашей кнопки. Агент не придумывает цифры и цены, не обещает результат, не называет конкурентов и не включает автоматический режим.',
        needs: [
          'Список поисковых фраз, по которым вы хотите быть найдены. Подойдёт и короткий, дополнять можно в любой момент.',
          'Факты о вашем деле: что вы делаете, как проходит работа, что входит в услугу. Только то, что вы готовы подтвердить.',
          'Стоп-слова: названия конкурентов и всё, что вы не хотите видеть в статьях.',
          'Место публикации: доступ к сайту или блогу, либо вы выкладываете одобренный текст сами.',
          'Желаемое число статей в неделю.',
        ],
        faq: [
          { q: 'Откуда агент берёт содержание статей?', a: 'Только из фактов, которые вы дали. Если фактов мало, статья получится короткой и с пометками, где вам нужно дополнить.' },
          { q: 'Это не будет выглядеть как текст нейросети?', a: 'Агент пишет простыми словами и держится ваших фактов. Вы читаете каждую статью и правите перед публикацией. Без вашей кнопки ничего не выходит.' },
          { q: 'Он обещает рост в поиске?', a: 'Нет. Поиск зависит от многого, и никто не может это обещать. Агент берёт на себя рутину: темы, черновики и проверку структуры.' },
          { q: 'Можно ли подключить мой сайт?', a: 'Если у вас WordPress или Tilda, подключение возможно при наличии доступа. Пока доступа нет, одобренная статья приходит вам, и вы публикуете её сами.' },
        ],
      },
      en: {
        name: 'Blog and SEO autopilot',
        headline: 'Every week your blog gets articles that answer your clients\' questions',
        promise:
          'You give the search phrases you want to be found by and a few facts about your business. The agent writes a draft using only those facts, checks it against search rules and sends it to you. An article reaches the site only after your button.',
        result: 'your blog runs without your routine work: topics are sorted, drafts are ready and checked, and you only read and approve',
        metaTitle: 'AI blog and SEO agent: articles for your phrases with owner approval | Fir Tech',
        metaDescription:
          'The agent writes blog articles for your search phrases and facts, checks the title, description and structure, sends them for approval and publishes only after your button.',
        niches: [
          { id: 'clinic', name: 'Clinics and salons', line: 'People search how to prepare for a visit and how services differ. The agent answers in your words and with your facts.' },
          { id: 'auto', name: 'Car services', line: 'Questions about oil, tyres and inspection are searched all year round. One article answers once and works for long.' },
          { id: 'school', name: 'Courses and schools', line: 'Parents and adult learners compare programmes. Articles help them understand before they call you.' },
          { id: 'shop', name: 'Shops', line: 'How to choose, how to care, what to use instead. Such articles bring people who do not know your name yet.' },
          { id: 'b2b', name: 'Services for business', line: 'Accounting, law, delivery. A clear article shows you know your field before the first conversation.' },
        ],
        pains: [
          {
            pain: 'A blog is started, two articles are written and then it is dropped: no time and no idea what to write about.',
            fix: 'You paste a list of phrases once. The agent takes them in turn and prepares drafts every week by itself, within your limit.',
          },
          {
            pain: 'Articles written by a neural network without control are full of invented figures and promises.',
            fix: 'The agent uses only your facts. Code checks that the text has no foreign figures, links, promises or your stop words.',
          },
          {
            pain: 'You have to think about titles, descriptions and structure so that search understands you.',
            fix: 'Code checks the key phrase in the title and the first paragraph, the length of the title and description, subheadings and volume. Whatever failed is marked on the card.',
          },
        ],
        does: [
          'Accepts a list of search phrases with notes, such as who it is for or what to mention. A repeated phrase is not kept twice.',
          'Once a week takes the next phrases from the queue, no more than your weekly article limit.',
          'Writes a draft only from the facts you allowed, in plain words, without prices and promises.',
          'Builds the page title and description itself instead of leaving them to the model.',
          'Checks the article by rules: key phrase, length, subheadings, foreign figures, links, stop words.',
          'Sends the article for approval together with the result of the checks. You edit in the same card.',
          'After the button sends exactly your text to the site. Once a week sends a short summary.',
        ],
        demo: {
          title: 'The agent prepares an article for the owner\'s phrase',
          lead: 'This is one week. The example uses an invented car service and plays by itself.',
          example: 'Example with an invented car service',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Topic queue · car service Motor',
              text: 'The owner\'s list holds the phrase «how to tell it is time to change the oil». Note: write for ordinary drivers, without hard terms.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'The article for «how to tell it is time to change the oil» is ready. Checks passed: the phrase is in the title and the first paragraph, three subheadings, no foreign figures. It will not go out without your button.',
            },
            {
              kind: 'draft',
              label: 'Article · blog of car service Motor',
              text: 'How to tell it is time to change the oil. Many drivers find out too late, so we put the signs in one place. Subheadings: «What to look at», «What we check during a visit», «How to book». The facts come only from your list.',
              approve: 'Approve the article',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The article is approved and sent to the site. The next phrase from the queue comes on Monday.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You paste a list of phrases and facts about your business. This is the base for every future article.' },
          { time: 'On Monday', text: 'The agent takes the next phrases, writes drafts, checks them and sends them to you with the result of the checks.' },
          { time: 'When it suits you', text: 'You read, edit and approve. The approved text goes to the site.' },
          { time: 'On Friday', text: 'A short weekly summary: how many articles went out, how many wait for your decision and how many phrases are left in the queue.' },
        ],
        integrations: ['WordPress', 'Tilda', 'Google Search Console', 'Yandex Webmaster', 'Telegraph and a Telegram channel', 'Telegram (drafts and owner approval)'],
        alone: 'Takes phrases in turn, writes drafts from your facts, checks them and sends them for approval.',
        waits: 'Nothing reaches the site without your button. The agent never invents figures or prices, never promises a result, never names competitors and never switches to automatic mode.',
        needs: [
          'A list of search phrases you want to be found by. A short one is fine, and you can add to it at any time.',
          'Facts about your business: what you do, how the work goes, what a service includes. Only what you are ready to confirm.',
          'Stop words: names of competitors and anything you do not want in the articles.',
          'A place to publish: access to your site or blog, or you post the approved text yourself.',
          'The number of articles per week you want.',
        ],
        faq: [
          { q: 'Where does the agent get the content of the articles?', a: 'Only from the facts you gave. If there are few facts, the article is short and marked where you need to add more.' },
          { q: 'Will it not look like a text from a neural network?', a: 'The agent writes in plain words and keeps to your facts. You read every article and edit it before publishing. Nothing goes out without your button.' },
          { q: 'Does it promise growth in search?', a: 'No. Search depends on many things and nobody can promise it. The agent takes the routine: topics, drafts and the structure check.' },
          { q: 'Can my site be connected?', a: 'If you have WordPress or Tilda, a connection is possible once access exists. Until then the approved article comes to you and you publish it yourself.' },
        ],
      },
    },
  },
  {
    id: 'invoicing',
    launch: '2026-12-28',
    dept: 'backoffice',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Документы и счета',
        headline: 'Закрыли сделку, а счёт и акт готовы к вашей кнопке, и вы не гоняетесь за должниками',
        promise:
          'Вы присылаете закрытую сделку: клиент, что сделано, сколько стоит. Агент собирает счёт или акт по вашим реквизитам, проверяет его и присылает вам. Клиенту документ уходит только после вашей кнопки. Если счёт не оплачен в срок, агент готовит вежливое напоминание, и оно тоже ждёт вас.',
        result: 'каждая закрытая сделка получает аккуратный документ с правильным номером, а неоплаченные счета не теряются',
        metaTitle: 'ИИ-агент документов и счетов: счёт, акт и напоминание с одобрением владельца | Fir Tech',
        metaDescription:
          'Агент готовит счета и акты по вашим реквизитам и суммам, проверяет их, присылает на одобрение и напоминает клиентам о неоплате вежливо и только после вашей кнопки.',
        niches: [
          { id: 'studio', name: 'Студии и агентства', line: 'Работ много, клиентов много, счета выставляются с опозданием. Агент делает черновик в день закрытия сделки.' },
          { id: 'courses', name: 'Курсы и школы', line: 'Оплата по группам и по месяцам. Агент следит, кто оплатил, и готовит напоминание остальным.' },
          { id: 'auto', name: 'Автосервисы', line: 'Акт выполненных работ нужен юридическим лицам после каждого визита. Агент готовит его по списку работ.' },
          { id: 'b2b', name: 'Услуги для бизнеса', line: 'Бухгалтерия, доставка, обслуживание. Регулярные счета выходят одинаково аккуратно, без ручного набора.' },
          { id: 'freelance', name: 'Частные специалисты', line: 'Фотограф, переводчик, мастер. Один человек не должен тратить вечер на оформление бумаг.' },
        ],
        pains: [
          {
            pain: 'Счёт выставляется через неделю после работы, потому что руки не доходят, а деньги приходят позже.',
            fix: 'Вы присылаете сделку одной строкой. Агент собирает документ и присылает его вам на одобрение в тот же день.',
          },
          {
            pain: 'В ручном счёте легко ошибиться: не та сумма, пропущена позиция, сбился номер.',
            fix: 'Суммы и реквизиты берутся только из ваших данных, номера идут по порядку, а код проверяет клиента, позиции, цены и срок оплаты. Что вызвало сомнение, помечено в карточке.',
          },
          {
            pain: 'Просить деньги неловко, поэтому неоплаченные счета тянутся и о них забывают.',
            fix: 'После срока агент готовит спокойное напоминание по фиксированному шаблону. Вы решаете, отправлять ли его, и оплата останавливает напоминания сразу.',
          },
        ],
        does: [
          'Принимает закрытые сделки списком: клиент, контакт, позиции с количеством и ценой. Одну сделку не выставляет дважды.',
          'Собирает счёт или акт из ваших реквизитов, позиций и сумм. Цены и итог считает код, а не модель.',
          'Нумерует документы по порядку внутри года.',
          'Проверяет: есть ли клиент и контакт, нет ли пустых позиций, нулевых цен и странного срока оплаты, не слишком ли велика сумма.',
          'Присылает документ вам на одобрение. Правки вы вносите в той же карточке, клиенту уйдёт ваш текст.',
          'После срока готовит напоминание о неоплаченном счёте, не чаще заданного интервала и не больше заданного числа раз.',
          'Раз в неделю присылает короткий итог: сколько выставлено, оплачено и просрочено.',
        ],
        demo: {
          title: 'Агент готовит счёт по закрытой сделке',
          lead: 'Так выглядит один счёт. Это пример на вымышленной студии, он проигрывается сам.',
          example: 'Пример на вымышленной студии',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Закрытая сделка · студия «Заря»',
              text: 'Владелец прислал строку: клиент ООО «Ромашка», позиция «Фотосъёмка каталога», одна, по цене из договора. Контакт клиента указан.',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Счёт готов. Реквизиты ваши, сумма из вашей строки, номер по порядку. Проверка пройдена: клиент и контакт указаны, позиций без цены нет. Клиенту он не уйдёт без вашей кнопки.',
            },
            {
              kind: 'draft',
              label: 'Счёт · для ООО «Ромашка»',
              text: 'Счёт на оплату. Исполнитель: студия «Заря», реквизиты из ваших настроек. Клиент: ООО «Ромашка». Позиция: фотосъёмка каталога. Итого считается из вашей суммы. Срок оплаты указан по вашему правилу.',
              approve: 'Одобрить и отправить',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Счёт отправлен клиенту. Если к сроку оплаты денег не будет, я подготовлю напоминание и покажу его вам.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы даёте реквизиты, валюту, префикс номера и срок оплаты по умолчанию. Это основа для всех документов.' },
          { time: 'Когда закрыта сделка', text: 'Вы присылаете строку со сделкой. Агент собирает счёт или акт и присылает вам с итогом проверки.' },
          { time: 'Когда вам удобно', text: 'Вы читаете, правите и одобряете. Одобренный документ уходит клиенту, а если контакта нет, приходит вам.' },
          { time: 'После срока оплаты', text: 'Если счёт не оплачен, агент готовит вежливое напоминание. Вы отправляете его кнопкой или оставляете как есть.' },
          { time: 'В пятницу', text: 'Короткий итог недели: сколько документов выставлено, оплачено и просрочено.' },
        ],
        integrations: ['Google Таблицы', 'amoCRM и Bitrix24', '1С или другая учётная система', 'Почта (письмо клиенту)', 'WhatsApp Business', 'Telegram (документы и одобрение владельцем)'],
        alone: 'Собирает документы из ваших данных, проверяет их, присылает на одобрение и готовит напоминания о неоплате.',
        waits: 'Ничего не уходит клиенту без вашей кнопки: ни документ, ни напоминание. Агент не придумывает суммы и реквизиты, не угрожает клиенту, не меняет цены и не включает автоматический режим.',
        needs: [
          'Ваши реквизиты в том виде, в каком они должны стоять в документе.',
          'Валюта и префикс номера, например «СЧ» или INV.',
          'Список закрытых сделок: клиент, контакт, позиции, количество и цена. Подойдёт вставка строк в чат.',
          'Правило срока оплаты и желаемое число напоминаний.',
          'Для автоматической отправки: доступ к почте или WhatsApp Business. Пока доступа нет, одобренный документ приходит вам.',
        ],
        faq: [
          { q: 'Откуда агент берёт суммы?', a: 'Только из ваших строк. Цены и итог считает код, модель к ним не прикасается. Если данных не хватает, в карточке будет пометка.' },
          { q: 'Подойдёт ли это для налоговой отчётности?', a: 'Агент готовит рабочие документы по вашей форме. Требования к форме и учёту определяет ваш бухгалтер, и мы согласуем с ним шаблон.' },
          { q: 'Он будет напоминать клиентам сам?', a: 'Нет. Он готовит текст по спокойному шаблону и показывает вам. Отправляется только то, что вы одобрили.' },
          { q: 'Можно ли подключить мою таблицу или CRM?', a: 'Да, если есть доступ. Пока подключения нет, вы присылаете сделки списком, и всё работает так же.' },
        ],
      },
      en: {
        name: 'Documents and invoices',
        headline: 'A deal is closed, the invoice and act are ready for your button, and you do not chase debtors',
        promise:
          'You send a closed deal: the client, what was done, what it costs. The agent builds an invoice or act from your requisites, checks it and sends it to you. The client gets the document only after your button. If an invoice is not paid on time, the agent prepares a polite reminder, and it waits for you too.',
        result: 'every closed deal gets a tidy document with the right number, and unpaid invoices do not get lost',
        metaTitle: 'AI documents and invoices agent: invoice, act and reminder with owner approval | Fir Tech',
        metaDescription:
          'The agent prepares invoices and acts from your requisites and amounts, checks them, sends them for approval and reminds clients about unpaid ones politely and only after your button.',
        niches: [
          { id: 'studio', name: 'Studios and agencies', line: 'There is a lot of work and many clients, and invoices go out late. The agent drafts one on the day the deal is closed.' },
          { id: 'courses', name: 'Courses and schools', line: 'Payment by group and by month. The agent tracks who paid and prepares a reminder for the rest.' },
          { id: 'auto', name: 'Car services', line: 'Companies need a completion act after every visit. The agent prepares it from the list of work.' },
          { id: 'b2b', name: 'Services for business', line: 'Accounting, delivery, maintenance. Regular invoices go out equally tidy, without manual typing.' },
          { id: 'freelance', name: 'Independent specialists', line: 'A photographer, a translator, a craftsman. One person should not spend an evening on paperwork.' },
        ],
        pains: [
          {
            pain: 'An invoice goes out a week after the work because there is no time, and the money comes later.',
            fix: 'You send the deal as one line. The agent builds the document and sends it to you for approval the same day.',
          },
          {
            pain: 'A manual invoice is easy to get wrong: a wrong amount, a missing line, a broken number.',
            fix: 'Amounts and requisites come only from your data, numbers run in order, and code checks the client, lines, prices and due date. Anything doubtful is marked on the card.',
          },
          {
            pain: 'Asking for money is awkward, so unpaid invoices drag on and get forgotten.',
            fix: 'After the due date the agent prepares a calm reminder from a fixed template. You decide whether to send it, and payment stops reminders at once.',
          },
        ],
        does: [
          'Accepts closed deals as a list: client, contact, lines with quantity and price. A deal is never invoiced twice.',
          'Builds an invoice or act from your requisites, lines and amounts. Code calculates prices and totals, not the model.',
          'Numbers documents in order within the year.',
          'Checks that the client and contact are there, that no line is empty or has a zero price, that the due date makes sense and that the total is not unusually large.',
          'Sends the document to you for approval. You edit in the same card, and the client gets your text.',
          'After the due date prepares a reminder about the unpaid invoice, no more often than the set gap and no more times than the set limit.',
          'Once a week sends a short summary: how many were issued, paid and overdue.',
        ],
        demo: {
          title: 'The agent prepares an invoice for a closed deal',
          lead: 'This is one invoice. The example uses an invented studio and plays by itself.',
          example: 'Example with an invented studio',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Closed deal · studio Zarya',
              text: 'The owner sent a line: client Romashka LLC, one item «Catalogue photo shoot», at the price from the contract. The client contact is given.',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'The invoice is ready. The requisites are yours, the amount comes from your line, the number follows the order. Checks passed: the client and contact are set, no line without a price. It will not reach the client without your button.',
            },
            {
              kind: 'draft',
              label: 'Invoice · for Romashka LLC',
              text: 'Invoice for payment. Contractor: studio Zarya, requisites from your settings. Client: Romashka LLC. Item: catalogue photo shoot. The total is calculated from your amount. The due date follows your rule.',
              approve: 'Approve and send',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The invoice was sent to the client. If the money has not arrived by the due date, I will prepare a reminder and show it to you.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You give your requisites, currency, number prefix and the default payment term. This is the base for every document.' },
          { time: 'When a deal closes', text: 'You send a line with the deal. The agent builds an invoice or act and sends it to you with the result of the checks.' },
          { time: 'When it suits you', text: 'You read, edit and approve. The approved document goes to the client, or to you if there is no contact.' },
          { time: 'After the due date', text: 'If the invoice is unpaid, the agent prepares a polite reminder. You send it with a button or leave it.' },
          { time: 'On Friday', text: 'A short weekly summary: how many documents were issued, paid and overdue.' },
        ],
        integrations: ['Google Sheets', 'amoCRM and Bitrix24', '1C or another accounting system', 'Email (a message to the client)', 'WhatsApp Business', 'Telegram (documents and owner approval)'],
        alone: 'Builds documents from your data, checks them, sends them for approval and prepares reminders about unpaid ones.',
        waits: 'Nothing goes to a client without your button: neither a document nor a reminder. The agent never invents amounts or requisites, never threatens a client, never changes prices and never switches to automatic mode.',
        needs: [
          'Your requisites as they must appear in the document.',
          'The currency and a number prefix, for example INV.',
          'A list of closed deals: client, contact, lines, quantity and price. Pasting lines into the chat is enough.',
          'The payment term rule and how many reminders you want.',
          'For automatic sending: access to email or WhatsApp Business. Until then the approved document comes to you.',
        ],
        faq: [
          { q: 'Where does the agent get the amounts?', a: 'Only from your lines. Code calculates prices and totals, and the model does not touch them. If data is missing, the card carries a note.' },
          { q: 'Is it suitable for tax reporting?', a: 'The agent prepares working documents in your form. The form and accounting requirements are set by your accountant, and we agree the template with them.' },
          { q: 'Will it remind clients by itself?', a: 'No. It prepares the text from a calm template and shows it to you. Only what you approved is sent.' },
          { q: 'Can my sheet or CRM be connected?', a: 'Yes, once access exists. Until then you send deals as a list and everything works the same way.' },
        ],
      },
    },
  },
  {
    id: 'support-247',
    launch: '2026-12-29',
    dept: 'support',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Поддержка клиентов 24/7',
        headline: 'Клиент пишет в любое время, а готовый ответ уже ждёт вашей кнопки, и на вопрос вы не отвечаете в десятый раз',
        promise:
          'Клиенты пишут вам в мессенджерах и на сайте. Агент находит ответ в ваших готовых ответах, пишет черновик и присылает вам. Клиент получает его только после вашей кнопки. Если вопрос о возврате денег, жалоба или юрист, агент ничего не отвечает, а сразу зовёт вас.',
        result: 'на типовые вопросы клиентов готов ваш собственный ответ, а сложные разговоры сразу попадают к вам',
        metaTitle: 'ИИ-агент поддержки клиентов: ответы из ваших готовых ответов с одобрением владельца | Fir Tech',
        metaDescription:
          'Агент отвечает на типовые вопросы клиентов вашими готовыми ответами, готовит черновик с одобрением владельца и сразу зовёт человека, если вопрос о деньгах или жалоба.',
        niches: [
          { id: 'salon', name: 'Салоны и студии', line: 'Спрашивают адрес, часы работы и как записаться. Эти ответы у вас уже есть, агент берёт их слово в слово.' },
          { id: 'clinic', name: 'Клиники', line: 'Вопросы о подготовке к визиту и графике повторяются. О диагнозах агент не говорит и передаёт вопрос врачу или администратору.' },
          { id: 'shop', name: 'Интернет-магазины', line: 'Где заказ, как обменять, как оплатить. Типовое готово сразу, спорное идёт к вам.' },
          { id: 'courses', name: 'Курсы и школы', line: 'Расписание, формат занятий, как пройти пробный урок. Агент отвечает по вашим правилам.' },
          { id: 'service', name: 'Сервисы и мастера', line: 'Клиент пишет вечером и ждёт ответа. К утру у вас уже лежит готовый черновик.' },
        ],
        pains: [
          {
            pain: 'Одни и те же вопросы приходят каждый день, и на них уходит время, которое нужно для дела.',
            fix: 'Вы один раз записываете свои ответы. Агент подбирает подходящий и присылает вам готовым, вы только нажимаете кнопку.',
          },
          {
            pain: 'Клиент написал вечером или в выходной и ушёл к тем, кто ответил быстрее.',
            fix: 'Черновик готов сразу, в любое время суток. Днём вы одобряете его одним нажатием, а если ответа долго нет, агент напоминает вам о нём.',
          },
          {
            pain: 'Автоответчик может сказать лишнее: пообещать возврат, назвать цену или поспорить с недовольным.',
            fix: 'О деньгах, жалобах и юристах агент не отвечает вообще, а зовёт вас. В остальных ответах нет цен, сроков и обещаний, которых вы не писали.',
          },
        ],
        does: [
          'Принимает сообщения клиентов списком или из подключённого канала. Одно сообщение даёт одну карточку, повтор не создаёт новой.',
          'Ищет ответ среди ваших готовых ответов по ключевым словам. Если совпадение надёжное, берёт ваш текст слово в слово.',
          'Если готового ответа нет, пишет осторожный черновик только из ваших фактов или сообщает клиенту, что вопрос передан коллеге.',
          'Темы денег, жалоб и юристов никогда не отвечает сам: сразу присылает вам сигнал без черновика.',
          'Присылает черновик вам на одобрение. Вы можете поправить текст, клиенту уйдёт ваш вариант.',
          'В рабочие часы напоминает вам об обращении, которое ждёт ответа дольше установленного срока. Ночью молчит.',
          'Раз в неделю присылает короткий итог: сколько обращений пришло, сколько отвечено и сколько передано человеку.',
        ],
        demo: {
          title: 'Агент готовит ответ клиенту вечером',
          lead: 'Так выглядит один вопрос. Это пример на вымышленном салоне, он проигрывается сам.',
          example: 'Пример на вымышленном салоне',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Сообщение клиента · салон «Лотос»',
              text: 'Вечером пишет клиентка: «Здравствуйте! До скольки вы работаете в субботу и где вас найти?»',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Вопрос про часы работы и адрес. Нашёл ваши готовые ответы на оба. Это обычная тема, возврата и жалобы нет. Черновик ниже, клиентке он не уйдёт без вашей кнопки.',
            },
            {
              kind: 'draft',
              label: 'Ответ · клиентке',
              text: 'Здравствуйте! Это ваш готовый ответ о часах работы и ваш готовый ответ об адресе, слово в слово. Ничего нового агент не добавил.',
              approve: 'Одобрить и отправить',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Ответ отправлен клиентке. Если придёт вопрос о возврате денег, я не стану отвечать и сразу позову вас.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы записываете свои ответы на частые вопросы и слова, при которых нужен человек. Это основа всех ответов.' },
          { time: 'Когда пришло сообщение', text: 'Агент подбирает ответ и присылает вам черновик. Если тема чувствительная, присылает сигнал без черновика.' },
          { time: 'Когда вам удобно', text: 'Вы читаете, правите и одобряете. Одобренный ответ уходит клиенту, а если контакта нет, приходит вам.' },
          { time: 'Если ответа долго нет', text: 'В рабочие часы агент один раз напомнит вам об обращении, которое ждёт слишком долго.' },
          { time: 'В пятницу', text: 'Короткий итог недели: сколько обращений пришло, отвечено и передано человеку.' },
        ],
        integrations: ['Telegram', 'WhatsApp Business', 'Instagram (сообщения бизнес-аккаунта)', 'Чат на вашем сайте', 'Google Таблицы (список готовых ответов)'],
        alone: 'Принимает вопросы клиентов, подбирает ответ из ваших готовых ответов, готовит черновик и следит за сроком ответа.',
        waits: 'Ничего не уходит клиенту без вашей кнопки. Агент не отвечает о деньгах, жалобах и юристах, не называет цен, сроков и скидок, не обещает возвраты и не включает автоматический режим.',
        needs: [
          'Ваши ответы на частые вопросы: адрес, часы работы, как записаться, как оплатить, что делать при переносе.',
          'Список слов, при которых нужен только человек, например возврат и жалоба. Базовый список мы дадим сами.',
          'Ваши рабочие часы, чтобы напоминание не приходило ночью.',
          'Для автоматического приёма и отправки: доступ к Telegram, WhatsApp Business или Instagram. Пока доступа нет, вы вставляете сообщения списком, а одобренный ответ приходит вам.',
        ],
        faq: [
          { q: 'Что агент отвечает сам, а что нет?', a: 'Сам он ничего не отправляет. Он готовит черновик из ваших ответов, и клиент получает его после вашей кнопки. О деньгах, жалобах и юристах черновика нет вообще, только сигнал вам.' },
          { q: 'Что, если ответа в моих готовых ответах нет?', a: 'Агент подготовит осторожный черновик только из ваших фактов или скажет клиенту, что вопрос передан коллеге. Цен, сроков и обещаний в нём не будет.' },
          { q: 'Можно ли поставить его на автоматический ответ?', a: 'Нет. Ответы клиентам идут только через вашу кнопку, и даже после многих одобрений автоматический режим не включается.' },
          { q: 'Как подключить Telegram или WhatsApp?', a: 'Нужен доступ вашего бизнес-аккаунта, и мы подключим его вместе с вами. Пока доступа нет, вы вставляете сообщения клиентов списком, и всё работает так же.' },
        ],
      },
      en: {
        name: 'Customer support 24/7',
        headline: 'A client writes at any hour and a ready answer is already waiting for your button, so you stop answering the same question for the tenth time',
        promise:
          'Clients write to you in messengers and on your site. The agent finds the answer in your own ready answers, writes a draft and sends it to you. The client gets it only after your button. If the question is about a refund, a complaint or a lawyer, the agent replies to nothing and calls you at once.',
        result: 'typical client questions already have your own answer ready, and difficult conversations reach you at once',
        metaTitle: 'AI customer support agent: answers from your own ready answers with owner approval | Fir Tech',
        metaDescription:
          'The agent answers typical client questions with your ready answers, prepares a draft for owner approval and calls a person at once when the question is about money or a complaint.',
        niches: [
          { id: 'salon', name: 'Salons and studios', line: 'People ask for the address, opening hours and how to book. You already have these answers, the agent takes them word for word.' },
          { id: 'clinic', name: 'Clinics', line: 'Questions about preparing for a visit and the schedule repeat. The agent never discusses diagnoses and passes the question to a doctor or administrator.' },
          { id: 'shop', name: 'Online shops', line: 'Where is my order, how to exchange, how to pay. The typical answer is ready at once, the disputed one goes to you.' },
          { id: 'courses', name: 'Courses and schools', line: 'Schedule, lesson format, how to take a trial lesson. The agent answers by your rules.' },
          { id: 'service', name: 'Services and craftsmen', line: 'A client writes in the evening and waits. By morning a ready draft is waiting for you.' },
        ],
        pains: [
          {
            pain: 'The same questions arrive every day and take time that the real work needs.',
            fix: 'You write your answers once. The agent picks the right one and sends it to you ready, and you only press a button.',
          },
          {
            pain: 'A client wrote in the evening or at the weekend and left for whoever answered faster.',
            fix: 'The draft is ready at once, at any hour. In the day you approve it with one press, and if there is no answer for long, the agent reminds you.',
          },
          {
            pain: 'An auto-responder can say too much: promise a refund, name a price or argue with an unhappy client.',
            fix: 'On money, complaints and lawyers the agent does not answer at all and calls you. Other answers hold no prices, terms or promises that you did not write.',
          },
        ],
        does: [
          'Takes client messages as a list or from a connected channel. One message makes one card, a repeat does not make another.',
          'Looks for the answer among your ready answers by keywords. When the match is solid, it takes your text word for word.',
          'If there is no ready answer, it writes a careful draft only from your facts, or tells the client that the question was passed to a colleague.',
          'Never answers topics of money, complaints and lawyers itself: it sends you an alert at once with no draft.',
          'Sends the draft to you for approval. You can edit the text, and the client gets your version.',
          'In working hours reminds you about an inquiry that has waited longer than the set time. Stays silent at night.',
          'Once a week sends a short summary: how many inquiries came, how many were answered and how many were passed to a person.',
        ],
        demo: {
          title: 'The agent prepares an answer for a client in the evening',
          lead: 'This is one question. The example uses an invented salon and plays by itself.',
          example: 'Example with an invented salon',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Client message · salon Lotus',
              text: 'In the evening a client writes: «Hello! Until what time are you open on Saturday and where can I find you?»',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'A question about opening hours and the address. I found your ready answers to both. It is an ordinary topic, no refund or complaint. The draft is below and will not reach the client without your button.',
            },
            {
              kind: 'draft',
              label: 'Answer · to the client',
              text: 'Hello! This is your ready answer about opening hours and your ready answer about the address, word for word. The agent added nothing new.',
              approve: 'Approve and send',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The answer was sent to the client. If a question about a refund arrives, I will not answer and will call you at once.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You write your answers to frequent questions and the words that need a person. This is the base of every answer.' },
          { time: 'When a message arrives', text: 'The agent picks an answer and sends you a draft. If the topic is sensitive, it sends an alert with no draft.' },
          { time: 'When it suits you', text: 'You read, edit and approve. The approved answer goes to the client, or to you if there is no contact.' },
          { time: 'If there is no answer for long', text: 'In working hours the agent reminds you once about an inquiry that has waited too long.' },
          { time: 'On Friday', text: 'A short weekly summary: how many inquiries came, were answered and were passed to a person.' },
        ],
        integrations: ['Telegram', 'WhatsApp Business', 'Instagram (business account messages)', 'Chat on your website', 'Google Sheets (the list of ready answers)'],
        alone: 'Takes client questions, picks an answer from your ready answers, prepares a draft and watches the response time.',
        waits: 'Nothing goes to a client without your button. The agent does not answer about money, complaints or lawyers, never names prices, terms or discounts, never promises refunds and never switches to automatic mode.',
        needs: [
          'Your answers to frequent questions: address, opening hours, how to book, how to pay, what to do when rescheduling.',
          'A list of words that need a person only, for example refund and complaint. We provide a basic list ourselves.',
          'Your working hours, so that a reminder does not arrive at night.',
          'For automatic receiving and sending: access to Telegram, WhatsApp Business or Instagram. Until then you paste messages as a list and the approved answer comes to you.',
        ],
        faq: [
          { q: 'What does the agent answer itself and what not?', a: 'It sends nothing itself. It prepares a draft from your answers, and the client gets it after your button. For money, complaints and lawyers there is no draft at all, only an alert to you.' },
          { q: 'What if my ready answers have no answer?', a: 'The agent prepares a careful draft only from your facts, or tells the client that the question was passed to a colleague. It holds no prices, terms or promises.' },
          { q: 'Can it be set to answer automatically?', a: 'No. Answers to clients go only through your button, and even after many approvals automatic mode does not switch on.' },
          { q: 'How do I connect Telegram or WhatsApp?', a: 'We need access to your business account and connect it together with you. Until then you paste client messages as a list and everything works the same way.' },
        ],
      },
    },
  },
  {
    id: 'hr-screening',
    launch: '2026-12-30',
    dept: 'backoffice',
    trust: 'propose',
    copy: {
      ru: {
        name: 'HR: отбор кандидатов',
        headline: 'Откликов много, а времени читать каждый нет: агент сверяет их с вашими требованиями и показывает, с кого начать',
        promise:
          'Отклики приходят из разных мест. Агент читает каждый и сверяет только с теми требованиями, которые записали вы: опыт, навыки, график, язык. Вам он присылает короткую карточку с пояснением по каждому пункту. Приглашение или отказ кандидату уходит после вашей кнопки, а решение о человеке всегда остаётся за вами.',
        result: 'каждый отклик прочитан и сверен с вашими требованиями, а вы тратите время только на разговоры с теми, кто подходит',
        metaTitle: 'ИИ-агент для отбора кандидатов: сверка откликов с вашими требованиями и одобрение владельца | Fir Tech',
        metaDescription:
          'Агент читает отклики, сверяет их с требованиями вакансии, которые записали вы, и готовит приглашение или вежливый ответ. Решение о кандидате и отправка остаются за вами.',
        niches: [
          { id: 'shop', name: 'Магазины и торговые точки', line: 'Продавцов и кассиров набирают постоянно. Агент сразу видит, кто подходит по графику и району.' },
          { id: 'cafe', name: 'Кафе и рестораны', line: 'Отклики на официантов и поваров приходят пачками. Вы видите пояснение по каждому, а не читаете всё подряд.' },
          { id: 'salon', name: 'Салоны красоты', line: 'Мастера пишут и присылают портфолио. Агент сверяет услуги и опыт с тем, что нужно вам.' },
          { id: 'clinic', name: 'Клиники', line: 'Администраторы и помощники врачей. Нужные документы и график проверяются по вашему списку.' },
          { id: 'service', name: 'Сервисы и мастерские', line: 'Нужен мастер на конкретный вид работ. Агент ищет в отклике именно этот навык.' },
        ],
        pains: [
          {
            pain: 'Откликов десятки, часть из них не по делу, и разбор съедает вечер.',
            fix: 'Агент читает каждый отклик сам и присылает короткую карточку с пояснением по каждому требованию. Вы читаете только карточки.',
          },
          {
            pain: 'Хороший кандидат написал первым и не дождался ответа, потому что вы были заняты.',
            fix: 'Отклик разобран сразу, а приглашение готово ещё до вашей проверки. Вам остаётся нажать кнопку.',
          },
          {
            pain: 'Автоматический отбор может отсеять человека по неверной причине или по признакам, которые нельзя учитывать.',
            fix: 'Агент сверяет только с вашими рабочими требованиями. Возраст, пол, национальность, семья и подобное он не оценивает. Отказать кандидату может только человек.',
          },
        ],
        does: [
          'Принимает отклики списком или из подключённого источника. Один отклик даёт одну карточку, повтор не создаёт новой.',
          'Сверяет отклик с требованиями вакансии, которые записали вы, и пишет по каждому пункту: подходит, не видно или нет.',
          'Не оценивает возраст, пол, национальность, семейное положение и другое, что не относится к работе. Такие слова в отклике агент не использует.',
          'Не отказывает сам. Даже если подходящих требований мало, карточка уходит вам с пояснением, а решение принимаете вы.',
          'Готовит приглашение на разговор или вежливый ответ и присылает вам на одобрение. Кандидат получает текст только после вашей кнопки.',
          'Если кандидат спрашивает про оплату, условия договора или юридические вопросы, агент не отвечает, а сразу зовёт вас.',
          'Раз в неделю присылает короткий итог: сколько откликов пришло, сколько приглашено и сколько ждёт вашего решения.',
        ],
        demo: {
          title: 'Агент разбирает один отклик на вакансию',
          lead: 'Так выглядит один отклик. Это пример на вымышленном кафе, он проигрывается сам.',
          example: 'Пример на вымышленном кафе',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Отклик · кафе «Чинара», вакансия официанта',
              text: 'Приходит отклик: «Работала официанткой два года в кафе у площади. Могу в вечерние смены и по выходным. Живу недалеко от кафе.»',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Сверил с вашими требованиями. Опыт официанта: подходит. Вечерние смены и выходные: подходит. Расстояние до кафе: подходит. Знание кассы: в отклике не видно, спросим на разговоре. Приглашение ниже, кандидатке оно не уйдёт без вашей кнопки.',
            },
            {
              kind: 'draft',
              label: 'Ответ · кандидатке',
              text: 'Здравствуйте! Спасибо за отклик на вакансию официанта в кафе «Чинара». Приглашаем вас познакомиться. Напишите, когда вам удобно прийти, и мы подтвердим время.',
              approve: 'Одобрить и отправить',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Приглашение отправлено. Решение о кандидатке остаётся за вами. Я записал, что про кассу нужно спросить при встрече.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы записываете требования вакансии: что обязательно, что желательно, какой график. Это основа всех карточек.' },
          { time: 'Когда пришёл отклик', text: 'Агент читает его и присылает вам карточку с пояснением по каждому требованию.' },
          { time: 'Когда вам удобно', text: 'Вы смотрите карточки, правите текст приглашения и одобряете. Одобренный текст уходит кандидату.' },
          { time: 'Если решения долго нет', text: 'В рабочие часы агент один раз напомнит вам о кандидатах, которые ждут ответа дольше срока.' },
          { time: 'В пятницу', text: 'Короткий итог недели: сколько откликов пришло, сколько приглашено и сколько ждёт решения.' },
        ],
        integrations: ['Telegram', 'Сайты вакансий (rabota.kz, hh.kz, их аналоги в вашей стране)', 'Электронная почта с откликами', 'Google Таблицы (список кандидатов)', 'Instagram (сообщения бизнес-аккаунта)'],
        alone: 'Принимает отклики, сверяет их с вашими рабочими требованиями, пишет пояснение по каждому пункту и готовит черновик ответа.',
        waits: 'Ни одно сообщение не уходит кандидату без вашей кнопки. Агент не отказывает, не оценивает личные признаки, не называет оплату и условия договора и не включает автоматический режим.',
        needs: [
          'Требования вакансии: что обязательно, что желательно, график и место работы.',
          'Ваш порядок общения: как проходит первый разговор и что вы пишете приглашённым.',
          'Откуда приходят отклики: сайт вакансий, почта, мессенджер или список, который вы вставляете сами.',
          'Для автоматического приёма откликов: доступ к вашему аккаунту работодателя, почте или мессенджеру. Пока доступа нет, вы вставляете отклики списком, а одобренный ответ приходит вам.',
        ],
        faq: [
          { q: 'Агент сам решает, кого взять?', a: 'Нет. Он сверяет отклик с вашими требованиями и объясняет по каждому пункту. Решение о человеке и любой отказ остаются за вами.' },
          { q: 'Что, если в отклике мало данных?', a: 'Агент так и напишет: по этому пункту в отклике не видно. Он не додумывает, а предлагает спросить на разговоре.' },
          { q: 'Учитывает ли агент возраст, пол или национальность?', a: 'Нет. Он сверяет только рабочие требования, которые записали вы, и не использует личные признаки, не связанные с работой.' },
          { q: 'Как подключить сайт вакансий или почту?', a: 'Нужен доступ вашего аккаунта работодателя или почтового ящика, и мы подключим его вместе с вами. Пока доступа нет, вы вставляете отклики списком, и всё работает так же.' },
        ],
      },
      en: {
        name: 'HR: candidate screening',
        headline: 'There are many applications and no time to read each one: the agent checks them against your requirements and shows where to start',
        promise:
          'The agent reads each application and checks it only against the requirements that you wrote: experience, skills, schedule. It sends you a short card with a note on every point. Any message goes to the candidate after your button, and the decision about a person stays with you.',
        result: 'every application is read and checked against your requirements, and you spend time only on talking to those who fit',
        metaTitle: 'AI agent for candidate screening: checks applications against your requirements, owner approval | Fir Tech',
        metaDescription:
          'The agent reads applications, checks them against the vacancy requirements that you wrote, and prepares an invitation or a polite reply. The decision about a candidate and sending stay with you.',
        niches: [
          { id: 'shop', name: 'Shops and retail points', line: 'Sellers and cashiers are hired all the time. The agent sees at once who fits the schedule and the district.' },
          { id: 'cafe', name: 'Cafes and restaurants', line: 'Applications for waiters and cooks come in batches. You see a note on each one instead of reading everything in a row.' },
          { id: 'salon', name: 'Beauty salons', line: 'Masters write and send a portfolio. The agent checks the services and experience against what you need.' },
          { id: 'clinic', name: 'Clinics', line: 'Administrators and doctors\' assistants. Required documents and schedule are checked against your list.' },
          { id: 'service', name: 'Services and workshops', line: 'You need a craftsman for one kind of work. The agent looks for exactly this skill in the application.' },
        ],
        pains: [
          {
            pain: 'There are dozens of applications, some are off topic, and sorting them takes the whole evening.',
            fix: 'The agent reads every application itself and sends a short card with a note on each requirement. You read only the cards.',
          },
          {
            pain: 'A good candidate wrote first and did not wait for an answer because you were busy.',
            fix: 'The application is sorted at once and the invitation is ready before your check. You only press a button.',
          },
          {
            pain: 'Automatic screening can drop a person for a wrong reason or by traits that must not be considered.',
            fix: 'The agent checks only against your work requirements. It does not judge age, gender, nationality, family and the like. Only a person can refuse a candidate.',
          },
        ],
        does: [
          'Takes applications as a list or from a connected source. One application makes one card, a repeat does not make another.',
          'Checks the application against the vacancy requirements that you wrote and notes each point: fits, not visible or no.',
          'Does not judge age, gender, nationality, family status or anything else that is not about the work. The agent does not use such words from an application.',
          'Never refuses on its own. Even when few requirements fit, the card comes to you with a note and you decide.',
          'Prepares an invitation to talk or a polite reply and sends it to you for approval. The candidate gets the text only after your button.',
          'If a candidate asks about pay, contract terms or legal questions, the agent does not answer and calls you at once.',
          'Once a week sends a short summary: how many applications came, how many were invited and how many wait for your decision.',
        ],
        demo: {
          title: 'The agent sorts one application for a vacancy',
          lead: 'This is one application. The example uses an invented cafe and plays by itself.',
          example: 'Example with an invented cafe',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Application · cafe Chinar, waiter vacancy',
              text: 'An application arrives: «I worked as a waitress for two years in a cafe by the square. I can take evening shifts and weekends. I live close to the cafe.»',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'I checked it against your requirements. Waiter experience: fits. Evening shifts and weekends: fits. Distance to the cafe: fits. Cash register skill: not visible in the application, we ask at the talk. The invitation is below and will not reach the candidate without your button.',
            },
            {
              kind: 'draft',
              label: 'Reply · to the candidate',
              text: 'Hello! Thank you for applying for the waiter vacancy at the cafe Chinar. We invite you to meet us. Write when it suits you to come and we will confirm the time.',
              approve: 'Approve and send',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The invitation was sent. The decision about the candidate stays with you. I noted that the cash register should be asked about at the meeting.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You write the vacancy requirements: what is a must, what is a plus, what schedule. This is the base of every card.' },
          { time: 'When an application arrives', text: 'The agent reads it and sends you a card with a note on each requirement.' },
          { time: 'When it suits you', text: 'You look at the cards, edit the invitation text and approve. The approved text goes to the candidate.' },
          { time: 'If there is no decision for long', text: 'In working hours the agent reminds you once about candidates who have waited longer than the set time.' },
          { time: 'On Friday', text: 'A short weekly summary: how many applications came, how many were invited and how many wait for a decision.' },
        ],
        integrations: ['Telegram', 'Job sites (rabota.kz, hh.kz, their equivalents in your country)', 'E-mail with applications', 'Google Sheets (the list of candidates)', 'Instagram (business account messages)'],
        alone: 'Takes applications, checks them against your work requirements, notes each point and prepares a draft reply.',
        waits: 'No message goes to a candidate without your button. The agent does not refuse, does not judge personal traits, never names pay or contract terms and never switches to automatic mode.',
        needs: [
          'The vacancy requirements: what is a must, what is a plus, the schedule and the place of work.',
          'Your order of talking: how the first conversation goes and what you write to invited people.',
          'Where applications come from: a job site, e-mail, a messenger or a list that you paste yourself.',
          'For automatic receiving of applications: access to your employer account, mailbox or messenger. Until then you paste applications as a list and the approved reply comes to you.',
        ],
        faq: [
          { q: 'Does the agent decide whom to hire?', a: 'No. It checks the application against your requirements and explains each point. The decision about a person and any refusal stay with you.' },
          { q: 'What if the application has little data?', a: 'The agent says so: this point is not visible in the application. It does not guess and suggests asking at the talk.' },
          { q: 'Does the agent consider age, gender or nationality?', a: 'No. It checks only the work requirements that you wrote and does not use personal traits that are not about the work.' },
          { q: 'How do I connect a job site or mail?', a: 'We need access to your employer account or mailbox and connect it together with you. Until then you paste applications as a list and everything works the same way.' },
        ],
      },
    },
  },
  {
    id: 'marketplace-seller',
    launch: '2026-12-31',
    dept: 'sales',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Продавец маркетплейса',
        headline: 'Покупатели на Kaspi и Uzum получают ответ, остатки под присмотром, а цену вы меняете только сами',
        promise:
          'Агент читает вопросы покупателей к вашим карточкам и готовит ответ из ваших собственных формулировок. Следит за остатками и сообщает, когда товар заканчивается. Видит цену конкурента и предлагает свою, но не ниже границы, которую задали вы. Ответ и новая цена применяются только после вашей кнопки.',
        result: 'вопросы покупателей не остаются без ответа, вы узнаёте о конце товара заранее, а цену меняете осознанно, с понятной нижней границей',
        metaTitle: 'ИИ-агент для продавца на Kaspi и Uzum: ответы покупателям, остатки и цены с вашим одобрением | Fir Tech',
        metaDescription:
          'Агент готовит ответы покупателям из ваших формулировок, следит за остатками и предлагает цену не ниже вашей границы. Ответ и цена применяются только после вашего одобрения.',
        niches: [
          { id: 'home', name: 'Товары для дома', line: 'Покупатели спрашивают про размер, материал и гарантию. Ответы вы пишете один раз, дальше агент берёт их из вашего списка.' },
          { id: 'electronics', name: 'Электроника и аксессуары', line: 'Вопросов про совместимость много, конкурентов тоже. Агент отвечает по вашим данным и подсказывает, когда цена выше рынка.' },
          { id: 'clothes', name: 'Одежда и обувь', line: 'Размеры и наличие меняются каждый день. Агент предупреждает, что нужный размер заканчивается.' },
          { id: 'kids', name: 'Детские товары', line: 'Родители пишут вечером и ждут быстрого ответа. Черновик готов к вашему утру.' },
          { id: 'food', name: 'Продукты и товары повседневного спроса', line: 'Остатки уходят быстро. Агент сообщает, что пора пополнить склад, пока карточка не опустела.' },
        ],
        pains: [
          {
            pain: 'Покупатель задал вопрос в карточке и ушёл к конкуренту, потому что вы ответили поздно.',
            fix: 'Агент готовит ответ сразу, как приходит вопрос. Вам остаётся прочитать и нажать кнопку.',
          },
          {
            pain: 'Товар закончился, а карточка осталась в продаже, и покупатель получил отмену заказа.',
            fix: 'Агент сверяет список остатков с вашим порогом и пишет вам, когда товара остаётся мало и когда его нет совсем.',
          },
          {
            pain: 'Цену снижают в спешке, и товар уходит ниже того, что вы готовы принять.',
            fix: 'Вы один раз записываете нижнюю границу цены для каждого товара. Агент никогда не предлагает ниже неё, а менять цену разрешаете только вы.',
          },
        ],
        does: [
          'Принимает вопросы покупателей списком или из подключённого кабинета. Один вопрос даёт один черновик, повтор не создаёт нового.',
          'Отвечает только вашими формулировками: если вопрос касается слова из вашего списка ответов, текст берётся оттуда без добавлений.',
          'Если вашего ответа нет, готовит нейтральный текст «уточним и ответим в рабочее время» и говорит вам об этом, а не придумывает характеристики.',
          'Вопросы о возврате денег, браке, жалобе или суде не отвечает, а сразу зовёт вас.',
          'Следит за остатками по вашему списку и один раз сообщает, когда товара мало или он закончился.',
          'Сравнивает вашу цену с ценой конкурента и предлагает снижение не ниже вашей границы. Предложение создаёт карточка, которую одобряете только вы.',
          'Раз в неделю присылает короткий итог: сколько вопросов пришло, на сколько отвечено, что ждёт вашего решения и какие товары заканчиваются.',
        ],
        demo: {
          title: 'Агент отвечает на вопрос покупателя и предлагает цену',
          lead: 'Так выглядит один вопрос и одно предложение по цене. Это пример на вымышленном магазине, он проигрывается сам.',
          example: 'Пример на вымышленном магазине',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Вопрос покупателя · магазин «Тихий дом», настольная лампа',
              text: 'Приходит вопрос под карточкой: «Здравствуйте! А на лампу есть гарантия?»',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'В вашем списке ответов есть про гарантию, беру его без изменений. Заодно вижу, что у конкурента та же лампа дешевле вашей. Предлагаю снижение, но не ниже вашей границы. Решение по цене за вами. Ответ покупателю ниже, он не уйдёт без вашей кнопки.',
            },
            {
              kind: 'draft',
              label: 'Ответ · покупателю',
              text: 'Здравствуйте! На лампу действует гарантия магазина, талон лежит в коробке. Спасибо, что выбрали «Тихий дом».',
              approve: 'Одобрить и отправить',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Ответ отправлен. Цену я не менял: предложение по цене ждёт вашего решения отдельной карточкой.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы записываете ответы на частые вопросы по каждому товару, порог остатка и нижнюю границу цены.' },
          { time: 'Когда пришёл вопрос', text: 'Агент готовит черновик ответа и присылает вам. Если вопрос про деньги или брак, он сразу зовёт вас.' },
          { time: 'Когда обновился список остатков', text: 'Если товара мало или нет, вы получаете одно сообщение, а не поток уведомлений.' },
          { time: 'Когда видна цена конкурента', text: 'Агент предлагает снижение не ниже вашей границы. Цена меняется только после вашей кнопки.' },
          { time: 'В понедельник', text: 'Короткий итог недели: вопросы, ответы, предложения по цене и товары, которые заканчиваются.' },
        ],
        integrations: ['Telegram', 'Kaspi.kz (кабинет продавца)', 'Uzum Market (кабинет продавца)', 'Google Таблицы (остатки и цены)'],
        alone: 'Принимает вопросы покупателей, готовит ответы из ваших формулировок, следит за остатками и считает, какую цену можно предложить не ниже вашей границы.',
        waits: 'Ни один ответ не уходит покупателю без вашей кнопки, а цена не меняется без неё никогда. Агент не называет цены и сроки сам, не отвечает на вопросы о возврате денег и браке и не включает автоматический режим.',
        needs: [
          'Ответы на частые вопросы по каждому товару: размеры, материал, гарантия, комплектация.',
          'Нижняя граница цены и порог остатка для каждого товара.',
          'Откуда приходят вопросы и остатки: кабинет продавца или список, который вы вставляете сами.',
          'Для подключения Kaspi или Uzum: доступ к кабинету продавца и ключ магазина. Пока доступа нет, вы вставляете вопросы и остатки списком, а одобренный ответ и цена приходят вам, и вы вносите их сами.',
        ],
        faq: [
          { q: 'Агент сам меняет цены?', a: 'Нет. Он только предлагает цену не ниже вашей границы. Цена меняется после вашей кнопки, и этот порядок нельзя перевести в автоматический режим.' },
          { q: 'Что, если в списке нет ответа на вопрос?', a: 'Агент подготовит нейтральный текст о том, что вы уточните и ответите, и скажет вам, что готового ответа нет. Характеристики он не придумывает.' },
          { q: 'Как подключить Kaspi или Uzum?', a: 'Нужен доступ к кабинету продавца и ключ магазина, мы подключим его вместе с вами. Пока доступа нет, вы вставляете вопросы и остатки списком, и всё работает так же.' },
          { q: 'Что с возвратами и жалобами?', a: 'Такие вопросы агент не отвечает. Он сообщает вам сразу, без черновика, и решаете вы.' },
        ],
      },
      en: {
        name: 'Marketplace seller',
        headline: 'Buyers on Kaspi and Uzum get an answer, stock is watched, and you change a price only yourself',
        promise:
          'The agent reads buyer questions on your product cards and prepares an answer from your own wording. It watches stock and tells you when an item runs out. It sees a competitor price and suggests its own, never under the floor you set. An answer and a new price take effect only after your button.',
        result: 'buyer questions do not stay unanswered, you learn that an item runs out in advance, and you change a price knowingly, with a clear floor',
        metaTitle: 'AI agent for a Kaspi and Uzum seller: buyer answers, stock and prices with your approval | Fir Tech',
        metaDescription:
          'The agent prepares buyer answers from your wording, watches stock and suggests a price never under your floor. An answer and a price take effect only after your approval.',
        niches: [
          { id: 'home', name: 'Home goods', line: 'Buyers ask about size, material and warranty. You write the answers once, then the agent takes them from your list.' },
          { id: 'electronics', name: 'Electronics and accessories', line: 'There are many compatibility questions and many competitors. The agent answers from your data and shows when the price is above the market.' },
          { id: 'clothes', name: 'Clothes and shoes', line: 'Sizes and availability change every day. The agent warns that a needed size is running out.' },
          { id: 'kids', name: 'Children goods', line: 'Parents write in the evening and expect a quick answer. The draft is ready for your morning.' },
          { id: 'food', name: 'Food and everyday goods', line: 'Stock goes fast. The agent tells you it is time to refill the warehouse before the card is empty.' },
        ],
        pains: [
          {
            pain: 'A buyer asked a question on the card and went to a competitor because you answered late.',
            fix: 'The agent prepares an answer as soon as a question arrives. You only read it and press a button.',
          },
          {
            pain: 'An item ran out, the card stayed on sale, and the buyer got a cancelled order.',
            fix: 'The agent checks the stock list against your threshold and writes to you when an item is low and when it is gone.',
          },
          {
            pain: 'A price is cut in a hurry and the item goes below what you are ready to accept.',
            fix: 'You write the price floor for each item once. The agent never suggests below it, and only you allow a price change.',
          },
        ],
        does: [
          'Takes buyer questions as a list or from a connected cabinet. One question makes one draft, a repeat does not make another.',
          'Answers only in your wording: if a question touches a word from your answer list, the text comes from there with nothing added.',
          'If you have no answer, it prepares a neutral text «we will check and answer in working hours» and tells you so, instead of inventing specifications.',
          'Does not answer questions about refunds, defects, complaints or court, and calls you at once.',
          'Watches stock from your list and tells you once when an item is low or gone.',
          'Compares your price with a competitor price and suggests a cut never under your floor. The suggestion is a card that only you approve.',
          'Once a week sends a short summary: how many questions came, how many were answered, what waits for your decision and which items run out.',
        ],
        demo: {
          title: 'The agent answers a buyer question and suggests a price',
          lead: 'This is one question and one price suggestion. The example uses an invented shop and plays by itself.',
          example: 'Example with an invented shop',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Buyer question · shop Quiet House, desk lamp',
              text: 'A question arrives under the card: «Hello! Does the lamp have a warranty?»',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'Your answer list has one about the warranty, I take it unchanged. I also see that a competitor sells the same lamp cheaper than you. I suggest a cut, never under your floor. The price decision is yours. The answer to the buyer is below and will not go without your button.',
            },
            {
              kind: 'draft',
              label: 'Answer · to the buyer',
              text: 'Hello! The lamp has the shop warranty, the card is in the box. Thank you for choosing Quiet House.',
              approve: 'Approve and send',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The answer was sent. I did not change the price: the price suggestion waits for your decision as a separate card.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You write answers to common questions for each item, the stock threshold and the price floor.' },
          { time: 'When a question arrives', text: 'The agent prepares a draft answer and sends it to you. If the question is about money or a defect, it calls you at once.' },
          { time: 'When the stock list is updated', text: 'If an item is low or gone you get one message, not a stream of notices.' },
          { time: 'When a competitor price is visible', text: 'The agent suggests a cut never under your floor. The price changes only after your button.' },
          { time: 'On Monday', text: 'A short weekly summary: questions, answers, price suggestions and items that run out.' },
        ],
        integrations: ['Telegram', 'Kaspi.kz (seller cabinet)', 'Uzum Market (seller cabinet)', 'Google Sheets (stock and prices)'],
        alone: 'Takes buyer questions, prepares answers from your wording, watches stock and works out which price can be suggested never under your floor.',
        waits: 'No answer goes to a buyer without your button, and a price never changes without it. The agent does not name prices or terms on its own, does not answer questions about refunds and defects and never switches to automatic mode.',
        needs: [
          'Answers to common questions for each item: size, material, warranty, contents.',
          'The price floor and the stock threshold for each item.',
          'Where questions and stock come from: the seller cabinet or a list that you paste yourself.',
          'To connect Kaspi or Uzum: access to the seller cabinet and the shop key. Until then you paste questions and stock as a list, and the approved answer and price come to you and you enter them yourself.',
        ],
        faq: [
          { q: 'Does the agent change prices itself?', a: 'No. It only suggests a price never under your floor. The price changes after your button, and this order cannot be switched to automatic.' },
          { q: 'What if the list has no answer to a question?', a: 'The agent prepares a neutral text saying that you will check and answer, and tells you that no ready answer exists. It does not invent specifications.' },
          { q: 'How do I connect Kaspi or Uzum?', a: 'We need access to the seller cabinet and the shop key, and connect it together with you. Until then you paste questions and stock as a list and everything works the same way.' },
          { q: 'What about refunds and complaints?', a: 'The agent does not answer such questions. It tells you at once, with no draft, and you decide.' },
        ],
      },
    },
  },
  {
    id: 'phone-receptionist',
    launch: '2027-01-01',
    dept: 'support',
    trust: 'propose',
    copy: {
      ru: {
        name: 'Голосовой администратор',
        headline: 'Ни один звонок не пропадает: итог разговора у вас в Telegram, а звонившему уходит ваш ответ после вашей кнопки',
        promise:
          'Агент принимает звонки на ваш номер, записывает, о чём спросил человек, и готовит ему одно сообщение из ваших ответов. Просьбу о записи передаёт вам и время не называет. Срочное, денежное и жалобу отдаёт человеку. Сообщение уходит после вашей кнопки.',
        result: 'пропущенные и вечерние звонки не теряются, вы видите суть каждого разговора в одном сообщении, а звонивший получает ответ от вас, а не молчание',
        metaTitle: 'ИИ-агент голосовой администратор: итог каждого звонка в Telegram, ответ звонившему после вашей кнопки | Fir Tech',
        metaDescription:
          'Агент принимает звонок, записывает суть и готовит звонившему сообщение из ваших ответов. Срочное и денежное он сразу передаёт вам. Сообщение уходит после вашей кнопки.',
        niches: [
          { id: 'clinic', name: 'Клиники и стоматологии', line: 'Администратор занят с пациентом, телефон звонит. Звонок не теряется, а срочное сразу доходит до вас.' },
          { id: 'salon', name: 'Салоны красоты', line: 'Мастер работает и не берёт трубку. Просьба о записи ждёт администратора в одном сообщении.' },
          { id: 'auto', name: 'Автосервисы', line: 'Звонят вечером и в выходные, когда сервис закрыт. Утром у вас готовый список, кому перезвонить.' },
          { id: 'cafe', name: 'Кафе и рестораны', line: 'Вопросы про адрес, часы и бронь повторяются. Ответы на них вы пишете один раз.' },
          { id: 'school', name: 'Курсы и школы', line: 'Родители звонят в обед и вечером. Пропущенный звонок получает сообщение и запись в списке на обратный звонок.' },
        ],
        pains: [
          {
            pain: 'Звонок пропущен, человек не перезвонил и записался к тем, кто ответил.',
            fix: 'Агент принимает звонок и записывает суть. Звонивший получает сообщение, а вы видите, кому перезвонить.',
          },
          {
            pain: 'Одни и те же вопросы про адрес, часы работы и запись отнимают время у живого администратора.',
            fix: 'Вы один раз пишете ответы. Агент берёт их без изменений и не добавляет от себя ни времени, ни цен.',
          },
          {
            pain: 'Срочный или недовольный звонок теряется среди обычных и доходит до вас через день.',
            fix: 'Слова о срочном деле, деньгах и жалобе агент распознаёт по вашему списку и сразу пишет вам. Черновика в этом случае нет, решаете вы.',
          },
        ],
        does: [
          'Принимает звонки на ваш номер и записывает, о чём спросил человек. Один звонок даёт одну карточку, повтор не создаёт новой.',
          'Отвечает только вашими формулировками: если разговор касается слова из вашего списка ответов, текст берётся оттуда без добавлений.',
          'Просьбу о записи не подтверждает сам: готовит нейтральное сообщение о том, что администратор подтвердит время, и показывает вам.',
          'Пропущенному звонку готовит сообщение о том, что вы перезвоните в рабочее время.',
          'Срочное, денежное и жалобу не отвечает, а сразу зовёт вас.',
          'Если звонок ждёт ответа дольше заданного вами срока в рабочее время, напоминает один раз.',
          'Раз в неделю присылает короткий итог: сколько звонков было, сколько записей просили, сколько передано вам.',
        ],
        demo: {
          title: 'Агент принимает звонок и готовит сообщение звонившему',
          lead: 'Так выглядит один звонок и одно сообщение. Это пример на вымышленной студии, он проигрывается сам.',
          example: 'Пример на вымышленной студии',
          replay: 'Показать ещё раз',
          steps: [
            {
              kind: 'review',
              label: 'Звонок · студия «Лира», вечер',
              text: 'Звонок после закрытия. Человек говорит: «Хочу записаться на среду и узнать, где вы находитесь».',
            },
            {
              kind: 'agent',
              label: 'Telegram · агент владельцу',
              text: 'Принял звонок. Человек просит запись и спрашивает адрес. Адрес есть в вашем списке ответов, беру его без изменений. Время записи я не называю: его подтвердит администратор. Сообщение звонившему ниже, оно не уйдёт без вашей кнопки.',
            },
            {
              kind: 'draft',
              label: 'Сообщение · звонившему',
              text: 'Здравствуйте! Мы на улице Светлой, вход со двора. Приняли вашу просьбу о записи, администратор подтвердит время в рабочее время. Спасибо, что позвонили в «Лиру».',
              approve: 'Одобрить и отправить',
            },
            {
              kind: 'done',
              label: 'Telegram · агент владельцу',
              text: 'Сообщение отправлено. Звонок остался в списке на подтверждение времени, пока вы не закроете его.',
            },
          ],
        },
        day: [
          { time: 'Один раз', text: 'Вы записываете ответы на частые вопросы, рабочие часы и слова, после которых звонок сразу идёт к вам.' },
          { time: 'Когда пришёл звонок', text: 'Агент записывает суть и присылает вам сообщение с готовым текстом для звонившего.' },
          { time: 'Если разговор срочный', text: 'Вы получаете сигнал сразу, без черновика, и решаете сами.' },
          { time: 'Если звонок ждёт ответа', text: 'В рабочее время вы получаете одно напоминание, а не поток уведомлений.' },
          { time: 'В понедельник', text: 'Короткий итог недели: звонки, просьбы о записи и переданные вам.' },
        ],
        integrations: ['Telegram', 'Номер телефона или SIP (оператор связи)', 'SMS', 'WhatsApp Business'],
        alone: 'Записывает суть звонка, определяет по вашим правилам, это запись, вопрос или пропущенный звонок, и готовит текст для звонившего из ваших ответов.',
        waits: 'Ни одно сообщение не уходит звонившему без вашей кнопки. Агент не называет цены, время и сроки, не подтверждает запись и не включает автоматический режим. Срочное, денежное и жалобу отдаёт вам.',
        needs: [
          'Ответы на частые вопросы: адрес, часы, как записаться, что взять с собой.',
          'Рабочие часы и слова, после которых звонок сразу идёт к вам.',
          'Номер у оператора связи или SIP-линия, ключ оператора и сервис распознавания речи. Они оплачиваются отдельно.',
          'Предупреждение в начале звонка о том, что разговор записывается, и согласие звонящих по правилам вашей страны.',
          'Живой голос, который отвечает на звонок, мы подключаем как пилот на один номер. Пока доступа нет, вы вставляете заметки о звонках списком, а готовый текст приходит вам, и вы отправляете его сами.',
        ],
        faq: [
          { q: 'Агент говорит голосом или пишет?', a: 'Голосовой ответ на звонок мы запускаем как пилот на один номер вместе с вами. Уже сейчас агент превращает звонок в понятное сообщение и готовит текст звонившему.' },
          { q: 'Можно ли предложить пилот?', a: 'Да. Напишите нам, подключим один номер на время пробы, договоримся о правилах записи разговоров и о том, какие слова сразу зовут вас.' },
          { q: 'Агент сам записывает клиента на время?', a: 'Нет. Он передаёт просьбу вам. Время подтверждает администратор, и этот порядок нельзя перевести в автоматический режим.' },
          { q: 'Что с записью разговоров?', a: 'Нужно предупреждение в начале звонка и согласие звонящих по правилам вашей страны. Тексты разговоров агент у себя не хранит, только id, вид обращения и счётчики.' },
        ],
      },
      en: {
        name: 'Phone receptionist',
        headline: 'No call is lost: the summary of every conversation is in your Telegram, and the caller gets your answer after your button',
        promise:
          'The agent takes calls on your number, notes what the person asked and prepares one message from your answers. It passes a booking request to you and names no time. Urgent, money and complaints go to a person. The message goes out after your button.',
        result: 'missed and evening calls do not get lost, you see the point of each conversation in one message, and the caller gets an answer from you instead of silence',
        metaTitle: 'AI voice receptionist: the summary of every call in Telegram, the caller answered after your button | Fir Tech',
        metaDescription:
          'The agent takes a call, notes the point and prepares a message for the caller from your answers. Urgent and money topics go straight to you. The message goes out after your button.',
        niches: [
          { id: 'clinic', name: 'Clinics and dentists', line: 'The administrator is with a patient and the phone rings. The call is not lost, and an urgent one reaches you at once.' },
          { id: 'salon', name: 'Beauty salons', line: 'The master is working and cannot pick up. A booking request waits for the administrator in one message.' },
          { id: 'auto', name: 'Auto service', line: 'People call in the evening and at weekends, when the service is closed. In the morning you have a ready list of whom to call back.' },
          { id: 'cafe', name: 'Cafes and restaurants', line: 'Questions about the address, hours and booking repeat. You write the answers once.' },
          { id: 'school', name: 'Courses and schools', line: 'Parents call at noon and in the evening. A missed call gets a message and a line in the callback list.' },
        ],
        pains: [
          {
            pain: 'A call is missed, the person does not call again and books with those who answered.',
            fix: 'The agent takes the call and notes the point. The caller gets a message, and you see whom to call back.',
          },
          {
            pain: 'The same questions about the address, hours and booking take time from a live administrator.',
            fix: 'You write the answers once. The agent takes them unchanged and adds no time or price of its own.',
          },
          {
            pain: 'An urgent or unhappy call gets lost among ordinary ones and reaches you a day later.',
            fix: 'The agent recognises words about an urgent matter, money and complaints from your list and writes to you at once. There is no draft in that case, you decide.',
          },
        ],
        does: [
          'Takes calls on your number and notes what the person asked. One call makes one card, a repeat does not make another.',
          'Answers only in your wording: if the conversation touches a word from your answer list, the text comes from there with nothing added.',
          'Does not confirm a booking request itself: prepares a neutral message that the administrator will confirm the time, and shows it to you.',
          'Prepares a message for a missed call saying that you will call back in working hours.',
          'Does not answer urgent, money and complaint topics, and calls you at once.',
          'If a call waits for an answer longer than the limit you set, inside working hours, it reminds you once.',
          'Once a week sends a short summary: how many calls came, how many asked to book, how many were passed to you.',
        ],
        demo: {
          title: 'The agent takes a call and prepares a message for the caller',
          lead: 'This is one call and one message. The example uses an invented studio and plays by itself.',
          example: 'Example with an invented studio',
          replay: 'Play again',
          steps: [
            {
              kind: 'review',
              label: 'Call · studio Lira, evening',
              text: 'A call after closing. The person says: «I want to book for Wednesday and find out where you are».',
            },
            {
              kind: 'agent',
              label: 'Telegram · agent to the owner',
              text: 'I took the call. The person asks to book and asks for the address. The address is in your answer list, I take it unchanged. I do not name a booking time: the administrator will confirm it. The message to the caller is below and will not go without your button.',
            },
            {
              kind: 'draft',
              label: 'Message · to the caller',
              text: 'Hello! We are on Svetlaya street, the entrance is from the yard. We got your booking request, the administrator will confirm the time in working hours. Thank you for calling Lira.',
              approve: 'Approve and send',
            },
            {
              kind: 'done',
              label: 'Telegram · agent to the owner',
              text: 'The message was sent. The call stays in the list waiting for a confirmed time until you close it.',
            },
          ],
        },
        day: [
          { time: 'Once', text: 'You write answers to common questions, working hours and the words after which a call goes straight to you.' },
          { time: 'When a call comes', text: 'The agent notes the point and sends you a message with a ready text for the caller.' },
          { time: 'If the conversation is urgent', text: 'You get a signal at once, with no draft, and decide yourself.' },
          { time: 'If a call waits for an answer', text: 'In working hours you get one reminder, not a stream of notices.' },
          { time: 'On Monday', text: 'A short weekly summary: calls, booking requests and those passed to you.' },
        ],
        integrations: ['Telegram', 'Phone number or SIP (telecom operator)', 'SMS', 'WhatsApp Business'],
        alone: 'Notes the point of a call, decides by your rules whether it is a booking, a question or a missed call, and prepares a text for the caller from your answers.',
        waits: 'No message goes to a caller without your button. The agent does not name prices, times or terms, does not confirm a booking and never switches to automatic mode. It hands urgent, money and complaint topics to you.',
        needs: [
          'Answers to common questions: address, hours, how to book, what to bring.',
          'Working hours and the words after which a call goes straight to you.',
          'A number from a telecom operator or a SIP line, the operator key and a speech recognition service. They are paid separately.',
          'A notice at the start of the call that the conversation is recorded, and the callers consent under the rules of your country.',
          'The live voice that answers a call we connect as a pilot on one number. Until then you paste call notes as a list, and the ready text comes to you and you send it yourself.',
        ],
        faq: [
          { q: 'Does the agent speak or write?', a: 'We launch the voice answer to a call as a pilot on one number together with you. Already now the agent turns a call into a clear message and prepares a text for the caller.' },
          { q: 'Can we start with a pilot?', a: 'Yes. Write to us, we connect one number for a trial, and agree on the rules for recording calls and on the words that call you at once.' },
          { q: 'Does the agent book a client for a time itself?', a: 'No. It passes the request to you. The administrator confirms the time, and this order cannot be switched to automatic.' },
          { q: 'What about recording calls?', a: 'A notice at the start of the call and the callers consent under the rules of your country are needed. The agent does not keep call texts, only the id, the kind of request and counters.' },
        ],
      },
    },
  },
]

export const dayAgentIds = dayAgents.map((a) => a.id)
