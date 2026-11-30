import { team } from '#lib/team.js';

/*
 * Practice areas: one source for the home cards, the expertise index, the
 * category pages and the contact form's pre-selection.
 *
 * `scope` lists the headline services for the home and index cards; keep it in step
 * with `page.services` below.
 * `page` holds the copy for the area's own page (/expertise/[id]); draft, pending the firm's approval.
 * `people` lists who works in each area (slugs from team.js), drawn from the
 * team profiles and the firm's earlier notes for each area.
 */
export const practiceAreas = [
    {
        id: 'civil-litigation',
        page: {
            title: 'Civil litigation lawyers in Calgary',
            blurb: 'Commercial, lease, real estate and fraud disputes. Peter Ridout has more than 30 years in litigation, before courts up to the Alberta Court of Appeal.',
            ask: 'Ask about a dispute',
            photo: 'Peter Ridout at work, or the Calgary Courts Centre',
            summary: 'Different disputes need different approaches. Some clients want us to take the problem off their hands; others want to be involved at every step. Some need careful negotiation to save a working relationship; others need quick action to recover a loss and move on. It’s our job to know the difference.',
            services: [
                ['Commercial disputes', 'including breach of contract'],
                ['Commercial lease disputes', 'for landlords and tenants'],
                ['Fraud claims', 'for victims of fraud and people accused of it'],
                ['Employment and contract disputes', 'for employers and employees'],
                ['Real estate disputes', 'vendor and purchaser claims, mortgage remedies, development disputes, syndication issues and title defects'],
                ['Insurance claims and coverage disputes', 'excluding personal injury and medical malpractice'],
                ['Matrimonial and domestic disputes', 'excluding custody issues']
            ],
            closing: 'Talk to Peter or Lilian about a dispute'
        },
        label: 'Civil Litigation',
        lede: 'Creative, flexible and timely solutions to commercial, lease, real estate and fraud disputes.',
        scope: ['Commercial & Contract Disputes', 'Commercial Lease Disputes', 'Real Estate Disputes', 'Fraud Claims'],
        people: ['peter', 'lilian'],
        cta: 'Talk to Peter or Lilian About a Dispute'
    },
    {
        id: 'corporate-commercial',
        page: {
            title: 'Corporate and commercial lawyers in Calgary',
            blurb: 'Business law for entrepreneurs and mid-sized companies: buying and selling, financing, agreements and governance, from a Calgary firm founded in 1913.',
            ask: 'Ask about your business',
            photo: 'A client meeting at the office, or Calgary’s business district',
            summary: 'Every company is different. We take the time to understand what yours needs, from the entrepreneur starting out to the mid-sized enterprise, across a range of industries.',
            services: [
                ['Business and asset acquisitions and sales', ''],
                ['Secured and structured financing', ''],
                ['Corporate agreements', 'shareholder agreements, joint ventures, limited partnerships and franchising'],
                ['General corporate counsel', 'from structuring to expansion to governance'],
                ['Contract drafting', 'employment, confidentiality and other agreements'],
                ['Corporate reorganizations and minute book maintenance', '']
            ],
            closing: 'Talk to us about your business'
        },
        label: 'Corporate & Commercial',
        lede: 'Business law advice from the entrepreneur to the mid-sized enterprise: acquisitions, financing, agreements and governance.',
        scope: ['Business Acquisitions & Sales', 'Shareholder Agreements', 'Corporate Governance', 'Minute Book Maintenance'],
        people: ['peter', 'jacqui', 'rana'],
        cta: 'Talk to Us About Your Business'
    },
    {
        id: 'real-estate',
        page: {
            title: 'Real estate lawyers in Calgary',
            blurb: 'Residential and commercial purchases, sales, financing and leasing, for individuals, realtors, developers, landlords, tenants and lenders.',
            ask: 'Ask about your property',
            photo: 'A Calgary street of homes, or the team reviewing closing documents',
            summary: 'Our lawyers and legal assistants advise individuals, realtors, developers, brokerages, property managers, landlords, tenants and lenders every day.',
            services: [
                ['Residential purchases, sales and financing', ''],
                ['Commercial purchases, sales and financing', ''],
                ['Commercial and residential leasing', ''],
                ['Land development', 'including subdivision lot sales'],
                ['Condominium organization and development', ''],
                ['New home construction and construction financing', ''],
                ['Builder work', ''],
                ['Mobile home sales', '']
            ],
            closing: 'Talk to us about your property'
        },
        label: 'Real Estate',
        lede: 'Residential and commercial real estate for individuals, realtors, developers, landlords, tenants and lenders.',
        scope: ['Residential Purchases & Sales', 'Commercial Purchases & Sales', 'Real Estate Financing', 'Commercial & Residential Leasing'],
        people: ['jacqui', 'robin', 'rana'],
        cta: 'Talk to Us About Your Property'
    },
    {
        id: 'wills-estate',
        page: {
            title: 'Wills and estates lawyers in Calgary',
            blurb: 'Wills, Enduring Powers of Attorney and Personal Directives. We have prepared hundreds of them, and Jacqueline Barron has more than 35 years in wills and estates.',
            ask: 'Ask about your estate',
            photo: 'Jacqueline Barron with a client, or a quiet desk with documents',
            summary: 'It doesn’t matter whether you are old or young, single or married, with or without children. There are legal complexities in every estate, and we can help you get them right.',
            services: [
                ['Wills', 'who receives what, and who looks after it'],
                ['Enduring Powers of Attorney', 'who manages your finances if you can’t'],
                ['Personal Directives', 'who makes personal and health decisions for you']
            ],
            when: ['Buying or selling a home or another major asset', 'Owning a new business', 'The birth or adoption of a child or grandchild', 'A death in the family', 'Marriage', 'Separation or divorce', 'Travel'],
            closing: 'Talk to Jacqueline about your estate'
        },
        label: 'Wills & Estates',
        lede: 'Wills, Enduring Powers of Attorney and Personal Directives, prepared for the important events in your life.',
        scope: ['Wills', 'Enduring Powers of Attorney', 'Personal Directives'],
        people: ['jacqui', 'marielle'],
        cta: 'Talk to Jacqueline About Your Estate'
    }
];

/** Re-exported for the practice pages; the directory lives in team.js. */
export const people = Object.fromEntries(team.map(p => [p.slug, p]));

export const getPracticeArea = (id) => practiceAreas.find(area => area.id === id);

/** Guide categories are slugged from post frontmatter; map them to practice areas. */
export const guideCategoryForArea = {
    'civil-litigation': 'civil-litigation',
    'corporate-commercial': 'corporate-commercial',
    'real-estate': 'real-estate',
    'wills-estate': 'wills-estate'
};

/** Practice areas a person works in, for their bio page. */
export const areasForPerson = (slug) => practiceAreas.filter(area => area.people.includes(slug));
