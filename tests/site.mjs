import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { createApp, handler } from '../dist/server/entry.mjs'

const serve = createApp(resolve('dist/client'), handler)
const origin = 'https://test.example'
async function get(path, status = 200, options = {}) {
  const response = await serve(new Request(new URL(path, origin), options))
  assert.equal(response.status, status, (options.method ?? 'GET') + ' ' + path + ' returned ' + response.status)
  return response
}
const html = async path => (await get(path)).text()
const post = (path, data, status, headers = {}) => get(path, status, {
  method: 'POST', headers: { origin, ...headers }, body: new URLSearchParams(data),
})

// Follow every local link from the listed pages, including styles and images.
async function links(pages) {
  const visited = new Set()
  for (const path of pages) {
    const page = await html(path)
    assert.match(page, /<h1[> ]/)
    for (const [, ref] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(ref, origin + path)
      if (url.origin !== origin || visited.has(url.href)) continue
      visited.add(url.href)
      const linked = await get(url.pathname)
      if (url.hash) assert.ok((await linked.text()).includes('id="' + url.hash.slice(1) + '"'), ref)
    }
  }
  await get('/does-not-exist/', 404)
  console.log(visited.size + ' distinct local links checked')
}

await links(['/', '/pricing/', '/waitlist/', '/thanks/'])
const home = await html('/')
assert.equal(home.match(/<polyline/g)?.length, 3)
assert.match(home, /points="0,20.4 /)
assert.doesNotMatch(home, /<script/)
const pricing = await html('/pricing/')
assert.match(pricing, /data-model="annual"/)
assert.match(pricing, /€120/)
const valid = { email: 'alex@example.org' }
const page = '/waitlist/'
const api = '/api/waitlist/'
assert.equal((await post(page, valid, 303)).headers.get('location'), '/thanks/')
assert.deepEqual(await (await post(api, valid, 200)).json(), { ok: true, saved: false })
await get(api, 405)
for (const path of [page, api]) {
  for (const data of [{}, { email: 'no-at-sign' }, { email: 'a'.repeat(260) + '@example.org' },
    [['email', valid.email], ['email', valid.email]]]) {
    const invalid = await post(path, data, 422)
    if (path === api) assert.deepEqual(await invalid.json(), { ok: false, field: 'email' })
  }
  await post(path, valid, 403, { origin: 'https://other.example' })
}
console.log('Report, pricing, HTML action and API verified')
