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
    integrationsTitle: 'Откуда берёт отзывы и куда пишет',
    faqTitle: 'Вопросы',
    priceTitle: 'Подписка',
    ctaChat: 'Обсудить подключение',
    ctaWrite: 'Написать нам',
    finalTitle: 'Подключим за несколько дней',
    finalText: 'Расскажите, какие у вас точки и площадки. Агент появится в вашем Telegram, остальное мы настроим сами.',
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
    integrationsTitle: 'Where it reads reviews and where it writes',
    faqTitle: 'Questions',
    priceTitle: 'Subscription',
    ctaChat: 'Discuss the setup',
    ctaWrite: 'Write to us',
    finalTitle: 'Connected in a few days',
    finalText: 'Tell us which places and platforms you have. The agent appears in your Telegram and we set up the rest.',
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
]

export const dayAgentIds = dayAgents.map((a) => a.id)
