import { contactCatalog } from '#lib/server/contact-catalog.js';

export const prerender = true;

/* The contact form's catalog for the short form at the end of each article (server-only data). */
export const load = () => ({ catalog: contactCatalog() });
