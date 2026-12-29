import type { RequestContext } from 'kiem/types'
import { validAddress } from '../../address'

export async function POST({ request }: RequestContext) {
  if (!await validAddress(request))
    return Response.json({ ok: false, field: 'email' }, { status: 422 })
  return Response.json({ ok: true, saved: false })
}
