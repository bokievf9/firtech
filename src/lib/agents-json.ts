import ru from '../content/ru'
import { agentOffers, agentPath } from './ai-teams'
import { dayAgentPath, dayAgents } from './day-agents'

// Public catalogue feed, GET /agents.json (Shell reads it daily to make the launch reels). RU strings, absolute urls.
// Only `id` is required by the contract; `launchedAt` (ISO date) is set for the daily agents and left out for the
// older roles. Built from the same data as the pages, so it never drifts. Recipe: docs/agent-of-the-day.md.
export type AgentFeedItem = { id: string; name: string; pain?: string; does?: string; result?: string; url: string; launchedAt?: string }

export function agentsFeed(site: string): { agents: AgentFeedItem[] } {
  const daily: AgentFeedItem[] = dayAgents.map((a) => ({
    id: a.id,
    name: a.copy.ru.name,
    pain: a.copy.ru.pains[0]?.pain,
    does: a.copy.ru.promise,
    result: a.copy.ru.result,
    url: `${site}/ru${dayAgentPath(a.id)}`,
    launchedAt: a.launch,
  }))
  const roles: AgentFeedItem[] = agentOffers.map((a) => {
    const c = ru.aiTeams.agents.items[a.id]
    return { id: a.id, name: c.title, does: c.promise, result: c.result, url: `${site}/ru${agentPath(a.id)}` }
  })
  return { agents: [...daily, ...roles] }
}
