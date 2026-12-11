export default defineEventHandler(async (event) => {
  const { quoteId, ownerId } = await readBody(event);

  const approval = await desk2app().approvals.request({
    userId: ownerId,
    title: `Send quote ${quoteId}?`,
    body: '€1,250 excl. VAT to Acme BV',
    deepLink: `/quotes/${quoteId}`,
  });
  // Save approval.id with the quote. The decision arrives at your webhook.
  return { approvalId: approval.id, status: approval.status };
});
