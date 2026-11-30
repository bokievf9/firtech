import { agentsFeed } from '@/lib/agents-json'
import { siteUrl } from '@/lib/site'

// Static-ish public feed of the agent catalogue (see lib/agents-json.ts), rebuilt at most every 5 minutes.
export const revalidate = 300

export function GET() {
  return Response.json(agentsFeed(siteUrl), { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=300' } })
}
