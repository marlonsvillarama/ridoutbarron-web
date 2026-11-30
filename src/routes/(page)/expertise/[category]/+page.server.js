import { error } from '@sveltejs/kit';
import { posts } from '#lib/posts.js';
import { practiceAreas, getPracticeArea, guideCategoryForArea } from '#lib/expertise.js';
import { situations, guideLabels } from '#lib/situations.js';
import { getPerson } from '#lib/team.js';
import { contactCatalog } from '#lib/server/contact-catalog.js';

export const prerender = true;

export function entries() {
    return practiceAreas.map(area => ({ category: area.id }));
}

/* Plain data only: the guide articles and profile bodies stay on the server. */
export function load({ params }) {
    const area = getPracticeArea(params.category);
    if (!area) error(404, 'Practice area not found');

    const postLink = (slug) => posts.find(p => p.slug === slug)?.link;

    return {
        area: { id: area.id, label: area.label, ...area.page },
        situations: situations
            .filter(s => s.area === area.id)
            .map(s => ({
                id: s.id,
                question: s.question,
                answer: s.answer,
                steps: s.steps,
                guide: s.guide && postLink(s.guide) ? { label: guideLabels[s.guide] ?? s.guide, link: postLink(s.guide) } : null
            })),
        people: area.people.map(getPerson).filter(Boolean).filter(p => p.group === 'lawyers').map(({ slug, name, first, role, image, link, group }) => ({ slug, name, first, role, image, link, group })),
        guides: posts
            .filter(p => p.categorySlug === guideCategoryForArea[area.id])
            .slice(0, 3)
            .map(({ slug, title, brief, link, duration }) => ({ slug, title, brief, link, duration })),
        others: practiceAreas.filter(a => a.id !== area.id).map(({ id, label }) => ({ id, label })),
        catalog: contactCatalog()
    };
}
