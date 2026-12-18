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
]

export const dayAgentIds = dayAgents.map((a) => a.id)
