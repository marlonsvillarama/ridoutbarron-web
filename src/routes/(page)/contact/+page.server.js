import { contactCatalog } from '#lib/server/contact-catalog.js';

export const load = () => ({ catalog: contactCatalog() });
