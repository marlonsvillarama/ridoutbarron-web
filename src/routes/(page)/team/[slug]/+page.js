import { error } from '@sveltejs/kit';
import { team, getPerson } from '#lib/team.js';
import { getProfile } from '#lib/profiles.js';
import { areasForPerson, guideCategoryForArea } from '#lib/expertise.js';
import { posts } from '#lib/posts';

export const prerender = true;

export function entries() {
    return team.map(p => ({ slug: p.slug }));
}

export function load({ params, data }) {
    const person = getPerson(params.slug);
    const profile = getProfile(params.slug);
    if (!person || !profile) error(404, 'Team member not found');

    const index = team.findIndex(p => p.slug === person.slug);
    const areas = areasForPerson(person.slug);
    // the sidebar's guides: the newest from the guide categories of the person's practice areas
    const categories = areas.map(a => guideCategoryForArea[a.id]).filter(Boolean);
    const guides = posts
        .filter(p => categories.includes(p.categorySlug))
        .slice(0, 5)
        .map(p => ({ link: p.link, title: p.title }));
    return {
        ...data,   // the contact catalog, from +page.server.js
        person,
        content: profile.content,
        areas,
        guides,
        prev: team[(index - 1 + team.length) % team.length],
        next: team[(index + 1) % team.length]
    };
}
