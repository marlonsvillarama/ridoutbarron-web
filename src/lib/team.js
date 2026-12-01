import { profiles } from '#lib/profiles.js';

/*
 * The firm's people, in display order. Names, roles and bios come from each
 * profile's frontmatter and body in src/content/profiles; this file only adds
 * the group, first name and photo. `primaryArea` (a practice-area id) sets the area the
 * contact form on the person's bio starts on, where their first listed area isn't their main one.
 */
const ROSTER = [
    { slug: 'peter', first: 'Peter', group: 'lawyers' },
    { slug: 'jacqui', first: 'Jacqueline', group: 'lawyers', primaryArea: 'wills-estate' },
    { slug: 'lilian', first: 'Lillian', group: 'lawyers' },
    { slug: 'robin', first: 'Robin', group: 'staff' },
    { slug: 'rana', first: 'Rana', group: 'staff' },
    { slug: 'marielle', first: 'Marielle', group: 'staff' }
];

export const team = ROSTER.map(person => {
    const profile = profiles.find(p => p.slug === person.slug) ?? {};
    return {
        ...person,
        name: profile.title,
        role: profile.role,
        image: `/images/team/mid/${person.slug}_mid.webp`,
        link: `/team/${person.slug}`
    };
});

export const getPerson = (slug) => team.find(p => p.slug === slug);
