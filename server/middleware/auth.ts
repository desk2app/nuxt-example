// Replace with your own auth (nuxt-auth-utils, Supabase, a session cookie...).
// desk2app only needs a stable id for the logged-in user.
export default defineEventHandler((event) => {
  event.context.user = { id: 'demo-user', name: 'Demo user' };
});
