import type { RequestContext } from 'kiem/types'
import { validAddress } from '../address'

export async function POST({ request }: RequestContext) {
  if (!await validAddress(request)) {
    return new Response(`<!doctype html>
      <html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Invalid address · Watchglass</title><link rel="stylesheet" href="/style.css">
      <main class="frame notice"><h1>Try again.</h1>
      <p>Enter one valid address like alex@example.org.</p>
      <a href="/waitlist/" class="button">Back to waitlist</a></main></html>`,
      { status: 422, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  }
  return new Response(null, { status: 303, headers: { Location: '/thanks/' } })
}
