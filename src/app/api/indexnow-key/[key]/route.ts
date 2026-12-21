import { keyFromPath, validIndexNowKey } from '@/lib/indexnow'

// GET /<key>.txt is rewritten here by next.config.ts as /api/indexnow-key/<name>. The key is answered only
// when the name equals INDEXNOW_KEY; every other name (and an unset or malformed key) is a plain 404.
export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const key = process.env.INDEXNOW_KEY?.trim()
  const { key: asked } = await params
  if (!validIndexNowKey(key) || keyFromPath(`/${asked}.txt`) !== key) {
    return new Response('Not found', { status: 404 })
  }
  return new Response(key, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
