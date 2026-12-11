import { verifyWebhook } from '@desk2app/sdk';

export default defineEventHandler(async (event) => {
  const raw = (await readRawBody(event, 'utf8')) ?? ''; // the raw body, not readBody()
  try {
    const e = await verifyWebhook(raw, getHeader(event, 'desk2app-signature'), useRuntimeConfig(event).desk2appWebhookSecret);
    if (e.type === 'approval.decided' && e.data.decision === 'approve') {
      // look up the quote by e.data.approvalId and send it
      console.log('approved', e.data.approvalId);
    }
    return 'ok';
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid signature' });
  }
});
