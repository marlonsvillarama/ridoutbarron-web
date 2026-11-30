import { posts } from "#lib/posts.js";
import { contactCatalog } from "#lib/server/contact-catalog.js";

export const prerender = true;

export function load() {
    return {
        posts,
        // the short contact form at the foot of the page
        catalog: contactCatalog()
    };
}
