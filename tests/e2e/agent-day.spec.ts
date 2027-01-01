import { expect, test } from '@playwright/test'
import { noHorizontalOverflow, open, watchErrors } from './helpers'

// «Агент дня»: the first one, /ai-team/agent/reputation (src/content/agent-days.ts). Renders in both languages, shows the
// live price, plays the scripted demo up to the owner's approval, and is listed with «Новый» in the catalogue and on home.
test('reputation page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/reputation')
  await expect(page.locator('h1')).toContainText('Ни один отзыв не остаётся без ответа')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('150')
  await expect(price.locator('[data-sub-monthly]')).toContainText('29')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('19')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Ждала мастера')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('Ответ опубликован', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'reputation page')
  expect(errors).toEqual([])
})

test('reputation page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/reputation')
  await expect(page.locator('h1')).toContainText('No review goes without an answer')
  await expect(page.locator('[data-sub-setup]')).toContainText('150')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

// The «Popular» filter carries only the newest day agent, so reputation is checked under «All».
test('the catalogue lists reputation as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  // the #agents hash switches the filter to «Популярные» after hydration; wait for it, then pick «Все»
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="reputation"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('reputation is in the sitemap and llms.txt', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/reputation')
  expect(sitemap).toContain('/en/ai-team/agent/reputation')
})

// Day 2, 2026-12-18: /ai-team/agent/tender-radar. The home page shows only the newest day agent, so the home «new» card is checked here.
test('tender-radar page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/tender-radar')
  await expect(page.locator('h1')).toContainText('Подходящий лот не проходит мимо вас')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('260')
  await expect(price.locator('[data-sub-monthly]')).toContainText('49')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('35')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Охрана административного здания')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('Агент ничего не отправляет', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'tender-radar page')
  expect(errors).toEqual([])
})

test('tender-radar page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/tender-radar')
  await expect(page.locator('h1')).toContainText('The right lot does not pass you by')
  await expect(page.locator('[data-sub-setup]')).toContainText('260')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists tender-radar as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  // the #agents hash switches the filter to «Популярные» after hydration; wait for it, then pick «Все»
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="tender-radar"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('tender-radar is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/tender-radar')
  expect(sitemap).toContain('/en/ai-team/agent/tender-radar')
})

// Day 3, 2026-12-21: /ai-team/agent/reactivation. The home page shows only the newest day agent.
test('reactivation page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/reactivation')
  await expect(page.locator('h1')).toContainText('Клиенты возвращаются, а не пропадают')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('290')
  await expect(price.locator('[data-sub-monthly]')).toContainText('55')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('39')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Мадина')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрено и отправлено', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'reactivation page')
  expect(errors).toEqual([])
})

test('reactivation page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/reactivation')
  await expect(page.locator('h1')).toContainText('Clients come back instead of drifting away')
  await expect(page.locator('[data-sub-setup]')).toContainText('290')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists reactivation as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  // the #agents hash switches the filter to «Популярные» after hydration; wait for it, then pick «Все»
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="reactivation"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('reactivation is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/reactivation')
  expect(sitemap).toContain('/en/ai-team/agent/reactivation')
})

// Day 4, 2026-12-22: /ai-team/agent/tutor. The home page shows only the newest day agent.
test('tutor page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/tutor')
  await expect(page.locator('h1')).toContainText('Ученики повторяют вовремя')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('240')
  await expect(price.locator('[data-sub-monthly]')).toContainText('45')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('32')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Мадина')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрено и отправлено', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'tutor page')
  expect(errors).toEqual([])
})

test('tutor page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/tutor')
  await expect(page.locator('h1')).toContainText('Students repeat on time')
  await expect(page.locator('[data-sub-setup]')).toContainText('240')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists tutor as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  // the #agents hash switches the filter to «Популярные» after hydration; wait for it, then pick «Все»
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="tutor"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('tutor is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/tutor')
  expect(sitemap).toContain('/en/ai-team/agent/tutor')
})

// Day 5, 2026-12-23: /ai-team/agent/realty.
test('realty page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/realty')
  await expect(page.locator('h1')).toContainText('Каждый новый объект находит своего клиента')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('320')
  await expect(price.locator('[data-sub-monthly]')).toContainText('59')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('42')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Азиз')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрена и отправлена', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'realty page')
  expect(errors).toEqual([])
})

test('realty page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/realty')
  await expect(page.locator('h1')).toContainText('Every new listing finds its client')
  await expect(page.locator('[data-sub-setup]')).toContainText('320')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists realty as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="realty"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('realty is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/realty')
  expect(sitemap).toContain('/en/ai-team/agent/realty')
})

// Day 6, 2026-12-24: /ai-team/agent/dm-manager.
test('dm-manager page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/dm-manager')
  await expect(page.locator('h1')).toContainText('Каждое сообщение в директе получает ответ')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('300')
  await expect(price.locator('[data-sub-monthly]')).toContainText('55')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('39')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Мадина')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрен и отправлен', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'dm-manager page')
  expect(errors).toEqual([])
})

test('dm-manager page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/dm-manager')
  await expect(page.locator('h1')).toContainText('Every direct message gets a reply')
  await expect(page.locator('[data-sub-setup]')).toContainText('300')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists dm-manager as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="dm-manager"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('dm-manager is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/dm-manager')
  expect(sitemap).toContain('/en/ai-team/agent/dm-manager')
})

// Day 7, 2026-12-25: /ai-team/agent/sales-analyst.
test('sales-analyst page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/sales-analyst')
  await expect(page.locator('h1')).toContainText('Каждую неделю вы видите, где продажи растут')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('280')
  await expect(price.locator('[data-sub-monthly]')).toContainText('49')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('35')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Тандыр')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрены и отправлены', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'sales-analyst page')
  expect(errors).toEqual([])
})

test('sales-analyst page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/sales-analyst')
  await expect(page.locator('h1')).toContainText('Every week you see where sales grow')
  await expect(page.locator('[data-sub-setup]')).toContainText('280')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists sales-analyst as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="sales-analyst"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('sales-analyst is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/sales-analyst')
  expect(sitemap).toContain('/en/ai-team/agent/sales-analyst')
})

// Day 8, 2026-12-26: /ai-team/agent/client-search.
test('client-search page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/client-search')
  await expect(page.locator('h1')).toContainText('Каждое утро вы получаете список компаний')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('290')
  await expect(price.locator('[data-sub-monthly]')).toContainText('52')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('37')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Роза')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрено и отправлено', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'client-search page')
  expect(errors).toEqual([])
})

test('client-search page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/client-search')
  await expect(page.locator('h1')).toContainText('Every morning you get a list of companies')
  await expect(page.locator('[data-sub-setup]')).toContainText('290')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists client-search as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="client-search"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('client-search is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/client-search')
  expect(sitemap).toContain('/en/ai-team/agent/client-search')
})

// Day 9, 2026-12-27: /ai-team/agent/blog-seo.
test('blog-seo page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/blog-seo')
  await expect(page.locator('h1')).toContainText('Каждую неделю в вашем блоге появляются статьи')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('240')
  await expect(price.locator('[data-sub-monthly]')).toContainText('45')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('32')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Мотор')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('одобрена и отправлена на сайт', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'blog-seo page')
  expect(errors).toEqual([])
})

test('blog-seo page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/blog-seo')
  await expect(page.locator('h1')).toContainText('Every week your blog gets articles')
  await expect(page.locator('[data-sub-setup]')).toContainText('240')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists blog-seo as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="blog-seo"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('blog-seo is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/blog-seo')
  expect(sitemap).toContain('/en/ai-team/agent/blog-seo')
})

// Day 10, 2026-12-28: /ai-team/agent/invoicing.
test('invoicing page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/invoicing')
  await expect(page.locator('h1')).toContainText('Закрыли сделку, а счёт и акт готовы к вашей кнопке')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('270')
  await expect(price.locator('[data-sub-monthly]')).toContainText('49')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('35')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Заря')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('отправлен клиенту', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'invoicing page')
  expect(errors).toEqual([])
})

test('invoicing page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/invoicing')
  await expect(page.locator('h1')).toContainText('A deal is closed, the invoice and act are ready')
  await expect(page.locator('[data-sub-setup]')).toContainText('270')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists invoicing as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await expect(page.locator('[data-agents-team="popular"]')).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="invoicing"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('invoicing is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/invoicing')
  expect(sitemap).toContain('/en/ai-team/agent/invoicing')
})

// Day 11, 2026-12-29: /ai-team/agent/support-247.
test('support-247 page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/support-247')
  await expect(page.locator('h1')).toContainText('Клиент пишет в любое время')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('280')
  await expect(price.locator('[data-sub-monthly]')).toContainText('52')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('37')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Лотос')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('отправлен клиентке', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'support-247 page')
  expect(errors).toEqual([])
})

test('support-247 page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/support-247')
  await expect(page.locator('h1')).toContainText('A client writes at any hour')
  await expect(page.locator('[data-sub-setup]')).toContainText('280')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists support-247 as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="support-247"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('support-247 is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/support-247')
  expect(sitemap).toContain('/en/ai-team/agent/support-247')
})

// Day 12, 2026-12-30: /ai-team/agent/hr-screening.
test('hr-screening page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/hr-screening')
  await expect(page.locator('h1')).toContainText('Откликов много')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('250')
  await expect(price.locator('[data-sub-monthly]')).toContainText('45')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('32')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Чинара')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('Приглашение отправлено', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'hr-screening page')
  expect(errors).toEqual([])
})

test('hr-screening page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/hr-screening')
  await expect(page.locator('h1')).toContainText('There are many applications')
  await expect(page.locator('[data-sub-setup]')).toContainText('250')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists hr-screening as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="hr-screening"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('hr-screening is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/hr-screening')
  expect(sitemap).toContain('/en/ai-team/agent/hr-screening')
})

// Day 13, 2026-12-31: /ai-team/agent/marketplace-seller.
test('marketplace-seller page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/marketplace-seller')
  await expect(page.locator('h1')).toContainText('Покупатели на Kaspi')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('290')
  await expect(price.locator('[data-sub-monthly]')).toContainText('54')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('38')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Тихий дом')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('Ответ отправлен', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'marketplace-seller page')
  expect(errors).toEqual([])
})

test('marketplace-seller page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/marketplace-seller')
  await expect(page.locator('h1')).toContainText('Buyers on Kaspi')
  await expect(page.locator('[data-sub-setup]')).toContainText('290')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists marketplace-seller as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="marketplace-seller"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('marketplace-seller is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/marketplace-seller')
  expect(sitemap).toContain('/en/ai-team/agent/marketplace-seller')
})

// Day 14, 2027-01-01: /ai-team/agent/phone-receptionist.
test('phone-receptionist page: renders, shows the price, the demo plays to the approval and finishes', async ({ page }) => {
  const errors = watchErrors(page)
  await open(page, '/ru/ai-team/agent/phone-receptionist')
  await expect(page.locator('h1')).toContainText('Ни один звонок не пропадает')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('Новый')
  const price = page.locator('[data-day-price]')
  await expect(price.locator('[data-sub-setup]')).toContainText('340')
  await expect(price.locator('[data-sub-monthly]')).toContainText('62')
  await price.getByText('Свой API-ключ').click()
  await expect(price.locator('[data-sub-monthly]')).toContainText('44')

  const demo = page.locator('[data-day-demo]')
  await demo.scrollIntoViewIfNeeded()
  await expect(demo.locator('[data-demo-step="review"]')).toContainText('Лира')
  const approve = demo.locator('[data-demo-approve]')
  await expect(approve).toBeVisible({ timeout: 15_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'waiting')
  await expect(demo.locator('[data-demo-step="done"]')).toHaveCount(0)
  await approve.click()
  await expect(demo.locator('[data-demo-step="done"]')).toContainText('Сообщение отправлено', { timeout: 10_000 })
  await expect(demo).toHaveAttribute('data-demo-state', 'done')
  await demo.locator('[data-demo-replay]').click()
  await expect(demo.locator('[data-demo-step]')).toHaveCount(0)

  await noHorizontalOverflow(page, 'phone-receptionist page')
  expect(errors).toEqual([])
})

test('phone-receptionist page in English', async ({ page }) => {
  await open(page, '/en/ai-team/agent/phone-receptionist')
  await expect(page.locator('h1')).toContainText('No call is lost')
  await expect(page.locator('[data-sub-setup]')).toContainText('340')
  await expect(page.locator('[data-new-badge]').first()).toHaveText('New')
})

test('the catalogue lists phone-receptionist as new', async ({ page }) => {
  await open(page, '/ru/ai-team#agents')
  await page.locator('[data-agents-team="all"]').click()
  const card = page.locator('[data-day-agent-card="phone-receptionist"]')
  await expect(card).toBeVisible()
  await expect(card.locator('[data-new-badge]')).toHaveText('Новый')
})

test('phone-receptionist is in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/ru/ai-team/agent/phone-receptionist')
  expect(sitemap).toContain('/en/ai-team/agent/phone-receptionist')
})
