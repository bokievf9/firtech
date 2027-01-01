// «Агент дня» (2026-12-01): every day agent is one record in src/content/agent-days.ts. These checks run over ALL records,
// so a new day only adds a record and a price line; nothing here changes.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const { dayAgents, dayAgentUi, NEW_DAYS } = await import('../src/content/agent-days.ts')
const lib = await import('../src/lib/day-agents.ts')
const { defaultPricing } = await import('../src/lib/pricing.ts')
const edit = await import('../src/lib/pricing-edit.ts')
const { pricesJson } = await import('../src/lib/prices-json.ts')
const { allAiTeamPaths } = await import('../src/lib/ai-teams.ts')
const { default: ru } = await import('../src/content/ru.ts')

function* strings(value, at = '') {
  if (typeof value === 'string') yield [at, value]
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* strings(v, `${at}[${i}]`)
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* strings(v, at ? `${at}.${k}` : k)
}
const shape = (v) =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v

test('day agents: unique ids, valid date and department, both languages in one shape', () => {
  assert.equal(new Set(lib.dayAgentIds).size, dayAgents.length)
  for (const a of dayAgents) {
    assert.match(a.id, /^[a-z][a-z0-9-]{1,30}$/, a.id)
    assert.match(a.launch, /^\d{4}-\d{2}-\d{2}$/, a.id)
    assert.ok(Number.isFinite(Date.parse(a.launch)), a.id)
    assert.ok(ru.aiTeams.items[a.dept], `${a.id} dept`)
    assert.deepEqual(shape(a.copy.ru), shape(a.copy.en), `${a.id} ru/en shape`)
  }
  assert.deepEqual(shape(dayAgentUi.ru), shape(dayAgentUi.en))
})

test('day agents: the page copy is complete', () => {
  for (const a of dayAgents)
    for (const locale of ['ru', 'en']) {
      const c = a.copy[locale]
      for (const key of ['name', 'headline', 'promise', 'result', 'metaTitle', 'metaDescription', 'alone', 'waits'])
        assert.ok(c[key].length >= 8, `${a.id} ${locale} ${key}`)
      assert.ok(c.metaDescription.length <= 200, `${a.id} ${locale} description length`)
      assert.ok(c.niches.length >= 3 && c.pains.length === 3 && c.does.length >= 4 && c.day.length >= 3, `${a.id} ${locale} lists`)
      assert.ok(c.faq.length >= 3 && c.needs.length >= 3 && c.integrations.length >= 2, `${a.id} ${locale} faq, needs, integrations`)
      const steps = c.demo.steps
      assert.ok(steps.length >= 3, `${a.id} ${locale} demo steps`)
      assert.equal(steps.filter((s) => s.kind === 'draft' && s.approve).length, 1, `${a.id} ${locale} one approval gate`)
      assert.equal(steps.at(-1).kind, 'done', `${a.id} ${locale} demo ends with the result`)
    }
})

test('day agents: copy rules (no dashes, no «бот», no Russia as a market, no money or growth promises)', () => {
  for (const a of dayAgents)
    for (const [locale, c] of Object.entries(a.copy))
      for (const [at, text] of [...strings(c), ...strings(dayAgentUi[locale])]) {
        assert.ok(!/[–—]/.test(text), `${a.id} ${locale} ${at} has a dash`)
        assert.ok(!/(^|\s)бот/i.test(text) && !/\bbots?\b/i.test(text), `${a.id} ${locale} ${at} says bot`)
        assert.ok(!/росси|russia|\bрф\b|рубл/i.test(text), `${a.id} ${locale} ${at} names Russia`)
        assert.ok(!/(\d+\s?%|в \d+ раз|\d+x\b|гарантируем рост|увелич\w+ (продаж|выручк))/i.test(text), `${a.id} ${locale} ${at} has a promise or a figure`)
        assert.ok(!/\$|usd|сомон|сум\b/i.test(text), `${a.id} ${locale} ${at} types a price`)
      }
})

test('day agents: the price is a pricing default, editable, and the page and the machine price list read it', () => {
  for (const a of dayAgents) {
    const p = defaultPricing.agentTypePrices[a.id]
    assert.ok(p && p.setup > 0 && p.monthly > 0 && p.byokMonthly <= p.monthly, `${a.id} default price`)
    for (const key of ['setup', 'monthly', 'byokMonthly']) assert.ok(edit.fieldOf(`agentTypePrices.${a.id}.${key}`), `${a.id} ${key} editable`)
    assert.deepEqual(lib.dayAgentPrice(a.id), p)
    const live = edit.applyOps(edit.emptyPrices(), [{ path: `agentTypePrices.${a.id}.monthly`, value: p.monthly + 10 }])
    assert.ok(live.ok)
    assert.equal(lib.dayAgentPrice(a.id, edit.resolvePricing(live.state.overrides)).monthly, p.monthly + 10)
    assert.deepEqual(pricesJson(defaultPricing).agentTypePrices[a.id], p)
  }
  assert.deepEqual(defaultPricing.agentTypePrices.reputation, { setup: 150, monthly: 29, byokMonthly: 19 })
  assert.deepEqual(defaultPricing.agentTypePrices['tender-radar'], { setup: 260, monthly: 49, byokMonthly: 35 })
  assert.deepEqual(defaultPricing.agentTypePrices.reactivation, { setup: 290, monthly: 55, byokMonthly: 39 })
  assert.deepEqual(defaultPricing.agentTypePrices.tutor, { setup: 240, monthly: 45, byokMonthly: 32 })
  assert.deepEqual(defaultPricing.agentTypePrices.realty, { setup: 320, monthly: 59, byokMonthly: 42 })
  assert.deepEqual(defaultPricing.agentTypePrices['dm-manager'], { setup: 300, monthly: 55, byokMonthly: 39 })
  assert.deepEqual(defaultPricing.agentTypePrices['sales-analyst'], { setup: 280, monthly: 49, byokMonthly: 35 })
  assert.deepEqual(defaultPricing.agentTypePrices['client-search'], { setup: 290, monthly: 52, byokMonthly: 37 })
  assert.deepEqual(defaultPricing.agentTypePrices['blog-seo'], { setup: 240, monthly: 45, byokMonthly: 32 })
  assert.deepEqual(defaultPricing.agentTypePrices.invoicing, { setup: 270, monthly: 49, byokMonthly: 35 })
  assert.deepEqual(defaultPricing.agentTypePrices['support-247'], { setup: 280, monthly: 52, byokMonthly: 37 })
  assert.deepEqual(defaultPricing.agentTypePrices['hr-screening'], { setup: 250, monthly: 45, byokMonthly: 32 })
  assert.deepEqual(defaultPricing.agentTypePrices['marketplace-seller'], { setup: 290, monthly: 54, byokMonthly: 38 })
  assert.deepEqual(defaultPricing.agentTypePrices['phone-receptionist'], { setup: 340, monthly: 62, byokMonthly: 44 })
  // an unknown type falls back to the generic agent subscription
  assert.deepEqual(lib.dayAgentPrice('nope'), defaultPricing.agentSubscription)
})

test('reputation: the first day agent', () => {
  const a = lib.dayAgent('reputation')
  assert.equal(a.launch, '2026-12-01')
  assert.equal(a.copy.ru.name, 'Отзывы и репутация')
  assert.equal(a.copy.en.name, 'Reviews and reputation')
  assert.deepEqual(a.copy.ru.niches.map((n) => n.id), ['clinic', 'salon', 'cafe', 'shop', 'auto'])
  for (const name of ['2ГИС', 'Google Maps', 'Instagram']) assert.ok(a.copy.ru.integrations.join(' ').includes(name), name)
})

test('tender-radar: the second day agent', () => {
  const a = lib.dayAgent('tender-radar')
  assert.equal(a.launch, '2026-12-18')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Тендерный радар')
  assert.equal(a.copy.en.name, 'Tender radar')
  assert.ok(a.copy.ru.integrations.join(' ').includes('zakup.gov.kz'))
  assert.equal(lib.latestNewDayAgents(1, new Date('2026-12-19T09:00:00Z'))[0].id, 'tender-radar')
})

test('reactivation: the third day agent', () => {
  const a = lib.dayAgent('reactivation')
  assert.equal(a.launch, '2026-12-21')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Возврат клиентов и напоминания')
  assert.equal(a.copy.en.name, 'Client return and reminders')
  // the next day's launch already counts as new from the evening before (age > -1), so it is among the new ones, not the only one
  assert.ok(lib.newDayAgents(new Date('2026-12-21T09:00:00Z')).some((x) => x.id === 'reactivation'))
})

test('tutor: the fourth day agent', () => {
  const a = lib.dayAgent('tutor')
  assert.equal(a.launch, '2026-12-22')
  assert.equal(a.dept, 'support')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'ИИ-репетитор для школ')
  assert.equal(a.copy.en.name, 'AI tutor for schools')
  assert.ok(lib.newDayAgents(new Date('2026-12-22T09:00:00Z')).some((x) => x.id === 'tutor'))
})

test('realty: the fifth day agent', () => {
  const a = lib.dayAgent('realty')
  assert.equal(a.launch, '2026-12-23')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Агент недвижимости')
  assert.equal(a.copy.en.name, 'Real estate agent')
  assert.ok(lib.newDayAgents(new Date('2026-12-23T09:00:00Z')).some((x) => x.id === 'realty'))
})

test('dm-manager: the sixth day agent', () => {
  const a = lib.dayAgent('dm-manager')
  assert.equal(a.launch, '2026-12-24')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Менеджер заявок в Instagram и WhatsApp')
  assert.equal(a.copy.en.name, 'Instagram and WhatsApp enquiry manager')
  assert.ok(lib.newDayAgents(new Date('2026-12-24T09:00:00Z')).some((x) => x.id === 'dm-manager'))
})

test('sales-analyst: the seventh day agent', () => {
  const a = lib.dayAgent('sales-analyst')
  assert.equal(a.launch, '2026-12-25')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Аналитик продаж')
  assert.equal(a.copy.en.name, 'Sales analyst')
  assert.ok(lib.newDayAgents(new Date('2026-12-25T09:00:00Z')).some((x) => x.id === 'sales-analyst'))
})

test('client-search: the eighth day agent', () => {
  const a = lib.dayAgent('client-search')
  assert.equal(a.launch, '2026-12-26')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Поиск клиентов')
  assert.equal(a.copy.en.name, 'Client search')
  assert.ok(lib.newDayAgents(new Date('2026-12-26T09:00:00Z')).some((x) => x.id === 'client-search'))
})

test('blog-seo: the ninth day agent', () => {
  const a = lib.dayAgent('blog-seo')
  assert.equal(a.launch, '2026-12-27')
  assert.equal(a.dept, 'marketing')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Автопилот блога и SEO')
  assert.equal(a.copy.en.name, 'Blog and SEO autopilot')
  assert.ok(lib.newDayAgents(new Date('2026-12-27T09:00:00Z')).some((x) => x.id === 'blog-seo'))
})

test('invoicing: the tenth day agent', () => {
  const a = lib.dayAgent('invoicing')
  assert.equal(a.launch, '2026-12-28')
  assert.equal(a.dept, 'backoffice')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Документы и счета')
  assert.equal(a.copy.en.name, 'Documents and invoices')
  assert.ok(lib.newDayAgents(new Date('2026-12-28T09:00:00Z')).some((x) => x.id === 'invoicing'))
})

test('support-247: the eleventh day agent', () => {
  const a = lib.dayAgent('support-247')
  assert.equal(a.launch, '2026-12-29')
  assert.equal(a.dept, 'support')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Поддержка клиентов 24/7')
  assert.equal(a.copy.en.name, 'Customer support 24/7')
  assert.ok(lib.newDayAgents(new Date('2026-12-29T09:00:00Z')).some((x) => x.id === 'support-247'))
})

test('hr-screening: the twelfth day agent', () => {
  const a = lib.dayAgent('hr-screening')
  assert.equal(a.launch, '2026-12-30')
  assert.equal(a.dept, 'backoffice')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'HR: отбор кандидатов')
  assert.equal(a.copy.en.name, 'HR: candidate screening')
  assert.ok(lib.newDayAgents(new Date('2026-12-30T09:00:00Z')).some((x) => x.id === 'hr-screening'))
})

test('marketplace-seller: the thirteenth day agent', () => {
  const a = lib.dayAgent('marketplace-seller')
  assert.equal(a.launch, '2026-12-31')
  assert.equal(a.dept, 'sales')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Продавец маркетплейса')
  assert.equal(a.copy.en.name, 'Marketplace seller')
  assert.ok(lib.newDayAgents(new Date('2026-12-31T09:00:00Z')).some((x) => x.id === 'marketplace-seller'))
})

test('phone-receptionist: the fourteenth day agent', () => {
  const a = lib.dayAgent('phone-receptionist')
  assert.equal(a.launch, '2027-01-01')
  assert.equal(a.dept, 'support')
  assert.equal(a.trust, 'propose')
  assert.equal(a.copy.ru.name, 'Голосовой администратор')
  assert.equal(a.copy.en.name, 'Phone receptionist')
  assert.equal(lib.latestNewDayAgents(1, new Date('2027-01-01T09:00:00Z'))[0].id, 'phone-receptionist')
})

test('day agents: «Новый» for NEW_DAYS days, the path is in the sitemap list, the page and the catalogue read the list', () => {
  const a = lib.dayAgent('reputation')
  assert.ok(lib.isNewDayAgent(a, new Date('2026-12-01T09:00:00Z')))
  assert.ok(lib.isNewDayAgent(a, new Date('2026-12-30T09:00:00Z')))
  assert.ok(!lib.isNewDayAgent(a, new Date(Date.parse('2026-12-01T00:00:00Z') + NEW_DAYS * 86_400_000)))
  for (const id of lib.dayAgentIds) {
    assert.ok(allAiTeamPaths.includes(`/ai-team/agent/${id}`), id)
    assert.equal(lib.dayAgentSource(id), `agent-${id}`)
  }
  const page = readFileSync('src/app/[locale]/ai-team/agent/[id]/page.tsx', 'utf8')
  assert.match(page, /\.\.\.dayAgentIds/)
  assert.match(page, /DayAgentPage/)
  assert.match(readFileSync('src/app/[locale]/ai-team/page.tsx', 'utf8'), /latestNewDayAgents\(\)/)
  assert.match(readFileSync('src/components/home-agents.tsx', 'utf8'), /latestNewDayAgents\(\)/)
  assert.match(readFileSync('src/app/llms.txt/route.ts', 'utf8'), /dayAgents\.map/)
})

test('/agents.json feed: contract shape, every day agent first with launchedAt, absolute RU urls', async () => {
  const { agentsFeed } = await import('../src/lib/agents-json.ts')
  const { agentIds } = await import('../src/lib/ai-teams.ts')
  const feed = agentsFeed('https://firtech.pro')
  assert.deepEqual(Object.keys(feed), ['agents'])
  assert.equal(feed.agents.length, lib.dayAgentIds.length + agentIds.length)
  assert.equal(new Set(feed.agents.map((a) => a.id)).size, feed.agents.length)
  for (const a of feed.agents) {
    assert.ok(a.id && typeof a.id === 'string')
    for (const key of Object.keys(a)) assert.ok(['id', 'name', 'pain', 'does', 'result', 'url', 'launchedAt'].includes(key), key)
    assert.match(a.url, /^https:\/\/firtech\.pro\/ru\/ai-team\/agent\/[a-z0-9-]+$/)
    assert.ok(a.name && a.does, a.id)
    if (a.launchedAt) assert.match(a.launchedAt, /^\d{4}-\d{2}-\d{2}$/)
  }
  const rep = feed.agents.find((a) => a.id === 'reputation')
  assert.equal(rep.launchedAt, '2026-12-01')
  assert.equal(rep.name, 'Отзывы и репутация')
  assert.ok(rep.pain)
  assert.equal(rep.url, 'https://firtech.pro/ru/ai-team/agent/reputation')
  assert.ok(JSON.parse(JSON.stringify(feed)).agents.length)
})
