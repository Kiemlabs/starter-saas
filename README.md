# Watchglass

A fictional uptime monitor with an illustrated report, a reactive pricing page and a waitlist that exposes HTML and JSON responses. It uses sample measurements only. No account is created, no email is sent and no address is stored.

## Run locally

Use Node.js 22.18 or newer and npm in a clone or GitHub template. The project pins [Kiem](https://kiem.build/) 0.0.1-alpha.8 as `kiem`.

```sh
npm ci
npm run dev
```

Open the URL printed by Kiem. To check links, build, exercise the production request handlers in memory and preview the result, run

```sh
npm run check -- --links
npm test
npm run preview
```

## Take a tour

- Edit the twelve samples per route in `src/pages/index.page.ts`. The loader calculates SVG points at build time. The report sends no browser JavaScript.
- Switch between monthly and yearly billing on `/pricing/`. Compare `npm run kiem -- why /pricing --js` with `npm run kiem -- why / --js`. With scripts disabled, both billing totals are still readable.
- Submit a sample address at `/waitlist/`. The page action returns a 303 redirect for a valid submission and an HTML error with status 422 otherwise.
- Open `src/address.ts` to change the shared rules. The two POST handlers accept form fields. Test the API against a local build started with `npm start` on port 3000.

```sh
curl -i --data 'email=sam%40example.org' http://127.0.0.1:3000/api/waitlist/
curl -i --data 'email=invalid' http://127.0.0.1:3000/api/waitlist/
```

The first response returns HTTP 200 and `{"ok":true,"saved":false}`. The second returns 422 and `{"ok":false,"field":"email"}`. Add a consent flow, storage and abuse protection before accepting real subscriptions.

## Deployment

Before publishing, replace `watchglass.example` throughout `src/` with your own host. Supply a raster Open Graph image in `src/layouts/Site.kiem` for preview clients that do not support SVG. Run `npm test` to recheck canonical URLs and social metadata.

Run `npm run build` and deploy the complete `dist/` directory on Node. Run `npm start` from the project root (or `node dist/server.mjs`). Serving only `dist/client/` omits the request handlers. Keep the server files outside the public directory. Behind a reverse proxy, set `KIEM_ORIGIN` to the exact public origin, including the scheme and any non-default port. Use the local defaults during development.

Original demo content and illustrations. MIT licensed.
