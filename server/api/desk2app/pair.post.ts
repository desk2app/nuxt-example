export default defineEventHandler(async (event) => {
  const user = event.context.user; // set by your auth middleware
  if (!user) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });

  return await desk2app().pairing.create({ userId: user.id, displayName: user.name });
  // -> { url, code, expiresAt }
});
