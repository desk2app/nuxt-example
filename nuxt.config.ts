export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  runtimeConfig: {
    // Server-only (not under `public`). Set at runtime with
    // NUXT_DESK2APP_API_KEY and NUXT_DESK2APP_WEBHOOK_SECRET.
    desk2appApiKey: '',
    desk2appWebhookSecret: '',
  },
});
