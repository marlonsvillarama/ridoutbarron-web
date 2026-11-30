import { error } from '@sveltejs/kit';
import { team, getPerson } from '#lib/team.js';
import { getProfile } from '#lib/profiles.js';
import { areasForPerson } from '#lib/expertise.js';

export const prerender = true;

export function entries() {
    return team.map(p => ({ slug: p.slug }));
}

export function load({ params, data }) {
    const person = getPerson(params.slug);
    const profile = getProfile(params.slug);
    if (!person || !profile) error(404, 'Team member not found');

    const index = team.findIndex(p => p.slug === person.slug);
    return {
        ...data,   // the contact catalog, from +page.server.js
        person,
        content: profile.content,
        areas: areasForPerson(person.slug),
        prev: team[(index - 1 + team.length) % team.length],
        next: team[(index + 1) % team.length]
    };
}
