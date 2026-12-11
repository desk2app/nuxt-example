export default defineEventHandler(async (event) => {
  const order = await readBody(event); // save it in your database first

  await desk2app().notifications.send({
    userId: order.ownerId,
    title: `New order #${order.id}`,
    body: `€${order.total} from ${order.customer}`,
    deepLink: `/orders/${order.id}`,
    dedupeKey: `order-${order.id}`,
  });
  return { ok: true };
});
