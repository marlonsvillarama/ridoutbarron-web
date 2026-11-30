import { practiceAreas } from '#lib/expertise.js';
import { situations } from '#lib/situations.js';
import { posts } from '#lib/posts.js';

/*
 * What the contact form needs to name a visitor's context (area, situation, article) and to
 * suggest reading after they send. Plain data, built at prerender time, so the form never
 * ships the guide articles to the browser. No people: every message goes to the firm's
 * shared inbox, never to a named lawyer.
 */
export const contactCatalog = () => ({
    areas: practiceAreas.map(({ id, label }) => ({ id, label })),
    situations: situations.map(({ id, question, area }) => ({ id, question, area })),
    posts: posts.map(({ slug, title, link, categorySlug }) => ({ slug, title, link, categorySlug }))
});
