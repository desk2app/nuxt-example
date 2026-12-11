import { Desk2App } from '@desk2app/sdk';

// Auto-imported in every server route. Never import this from a component.
export const desk2app = () => new Desk2App({ apiKey: useRuntimeConfig().desk2appApiKey });
