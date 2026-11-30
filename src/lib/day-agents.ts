import { dayAgents, dayAgentUi, NEW_DAYS, type DayAgent, type DayAgentCopy, type DayAgentLocale, type DayAgentUi } from '../content/agent-days'
import { agentSubscriptionOf, defaultPricing, type Pricing, type Subscription } from './pricing'

// Helpers over the daily agent catalogue (src/content/agent-days.ts). The pages live under the same path as the
// roles of the AI teams, `/[locale]/ai-team/agent/[id]`, so links, the sitemap and the lead `source` look alike.
export { dayAgents, dayAgentUi, NEW_DAYS }
export type { DayAgent, DayAgentCopy, DayAgentLocale, DayAgentUi }

export const dayAgentIds = dayAgents.map((a) => a.id)

export function isDayAgentId(value: string): boolean {
  return dayAgentIds.includes(value)
}

export function dayAgent(id: string): DayAgent {
  const found = dayAgents.find((a) => a.id === id)
  if (!found) throw new Error(`unknown day agent ${id}`)
  return found
}

export const dayAgentCopy = (id: string, locale: DayAgentLocale): DayAgentCopy => dayAgent(id).copy[locale]
export const dayAgentPath = (id: string) => `/ai-team/agent/${id}`
export const dayAgentPaths = dayAgentIds.map(dayAgentPath)
export const dayAgentSource = (id: string) => `agent-${id}`.slice(0, 40)

// The live price of an agent type: its own line in the pricing (defaults plus the owner's overrides), else the generic
// one-agent subscription.
export function dayAgentPrice(id: string, pricing: Pricing = defaultPricing): Subscription {
  return { ...(pricing.agentTypePrices[id] ?? agentSubscriptionOf(pricing)) }
}

// «Новый»: the first NEW_DAYS days after the launch date.
export function isNewDayAgent(agent: DayAgent, now: Date = new Date()): boolean {
  const age = (now.getTime() - Date.parse(`${agent.launch}T00:00:00Z`)) / 86_400_000
  return age > -1 && age < NEW_DAYS
}

export const newDayAgents = (now: Date = new Date()) => dayAgents.filter((a) => isNewDayAgent(a, now))

// Home and the «Популярные» filter show only the newest launch, so a new agent every day never floods them.
export const latestNewDayAgents = (limit = 1, now: Date = new Date()) =>
  [...newDayAgents(now)].sort((a, b) => b.launch.localeCompare(a.launch)).slice(0, limit)
