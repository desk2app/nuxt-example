<script setup lang="ts">
const link = ref<{ url: string; code: string } | null>(null);
const log = ref('');
const post = (path: string, body?: Record<string, unknown>) => $fetch<any>(path, { method: 'POST', body });
const pair = async () => { link.value = await post('/api/desk2app/pair'); };
const run = async (path: string, body: Record<string, unknown>) => { log.value = JSON.stringify(await post(path, body)); };
</script>

<template>
  <main style="font-family: system-ui, sans-serif; max-width: 560px; margin: 40px auto; padding: 0 16px">
    <h1>desk2app + Nuxt</h1>
    <p>1. Connect your iPhone, 2. send a push that opens the right page, 3. ask for Face ID approval.</p>
    <button @click="pair">Connect my phone</button>
    <p v-if="link">Scan or open on your iPhone: <a :href="link.url">{{ link.url }}</a><br />Or enter code <b>{{ link.code }}</b> in the desk2app app.</p>
    <p>
      <button @click="run('/api/orders', { id: 1042, ownerId: 'demo-user', total: '1,250', customer: 'Acme BV' })">Send test notification</button>
      <button @click="run('/api/quotes/send', { quoteId: 'Q-2041', ownerId: 'demo-user' })">Ask for approval</button>
    </p>
    <pre>{{ log }}</pre>
  </main>
</template>
