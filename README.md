# desk2app + Nuxt example

Send iPhone and Android push notifications that open the right page, and ask for Face ID approval, from Nuxt server routes.

[desk2app](https://desk2app.com) opens your web app full screen on iPhone and Android and delivers push notifications that deep-link into it. No native app, no APNs certificates, no App Store review for your app.

Full guide: **[Send iPhone push notifications with Nuxt](https://desk2app.com/docs/send-with-nuxt)**

**Before you start:** create a free account at [desk2app.com](https://desk2app.com/signup), add your app's https URL as a portal, verify the domain and create a server key. Install desk2app on your phone ([iPhone](https://apps.apple.com/app/desk2app/id6843775882) or [Android](https://play.google.com/store/apps/details?id=com.desk2app.app)).

## Run it

```bash
npm install
cp .env.example .env   # add your key
npm run dev
```

Open http://localhost:3000 and click **Connect my phone**, then **Send test notification**. Production: `npm run build && npm start`.

## What's inside

- `nuxt.config.ts`: server-only `runtimeConfig`, filled from `NUXT_DESK2APP_API_KEY` and `NUXT_DESK2APP_WEBHOOK_SECRET`
- `server/utils/desk2app.ts`: the SDK client, auto-imported in server routes
- `server/api/**`: routes for pairing, notifications, approvals and the webhook (`readRawBody`)
- `app/app.vue`: a test page with three buttons
- `server/middleware/auth.ts`: replace with your own auth

| Endpoint | What it does |
|---|---|
| `POST /api/desk2app/pair` | One-time link and code so the logged-in user can connect their phone |
| `POST /api/orders` | Sends a push that opens `/orders/<id>` on your domain |
| `POST /api/quotes/send` | Asks for approval: Approve or Reject with Face ID on the phone |
| `POST /api/desk2app/webhook` | Receives the decision and verifies the `desk2app-signature` header |

## Notes

- The API key is a server secret. Never put it in frontend code or commit it.
- `userId` is your own user id. Use the same id for the pairing link and for notifications.
- `deepLink` must be a path on your verified domain.
- Set the webhook URL in your [dashboard](https://desk2app.com/dashboard) under **Approval webhook** and store the secret as `NUXT_DESK2APP_WEBHOOK_SECRET`. Without a webhook, read the decision with `GET /v1/approvals/<id>`.

## Questions people ask

- [Web push not working on iPhone: causes and alternatives](https://desk2app.com/answers/web-push-not-working-iphone)
- [desk2app vs OneSignal](https://desk2app.com/compare/onesignal)
- [What it costs to turn a web app into an iPhone app](https://desk2app.com/answers/cost-to-turn-web-app-into-iphone-app)

## Links

- Step-by-step guide: https://desk2app.com/docs/send-with-nuxt
- Other frameworks: [Next.js](https://desk2app.com/docs/send-with-nextjs) · [Express](https://desk2app.com/docs/send-with-express) · [FastAPI](https://desk2app.com/docs/send-with-fastapi) · [SvelteKit](https://desk2app.com/docs/send-with-sveltekit) · [Nuxt](https://desk2app.com/docs/send-with-nuxt) · [Astro](https://desk2app.com/docs/send-with-astro) · [React Router](https://desk2app.com/docs/send-with-react-router)
- [Quickstart](https://desk2app.com/docs/quickstart) · [MCP server](https://desk2app.com/docs/mcp) · [API reference](https://desk2app.com/openapi.json)

MIT licensed. desk2app is made by [DIGEO](https://desk2app.com/about).
