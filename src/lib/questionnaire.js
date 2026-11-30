/*
 * The /services questionnaire. Shared by the home page's question section,
 * whose answers deep-link into step 2 (/services?about=<key>).
 *
 * DRAFT COPY, PENDING THE FIRM'S APPROVAL.
 * `situations` are ids from situations.js, most likely first.
 */
export const reasons = [
    {
        key: 'dispute',
        label: 'Something’s gone wrong with someone',
        detail: 'A lawsuit, an unpaid bill, a lease, a deal that fell apart',
        area: 'civil-litigation',
        situations: ['served', 'unpaid', 'lease', 'deal-fell-apart', 'fraud', 'worth-fighting', 'gone-quiet']
    },
    {
        key: 'property',
        label: 'We’re buying, selling or changing a property',
        detail: 'A home, a title change, a mortgage, commercial space',
        area: 'real-estate',
        situations: ['first-home', 'rpr', 'change-title', 'poa-sale', 'commercial-property', 'refinance']
    },
    {
        key: 'business',
        label: 'I’m starting, running or selling a business',
        detail: 'Incorporating, partners, buying in, the minute book',
        area: 'corporate-commercial',
        situations: ['partner-agreement', 'incorporate', 'buying-business', 'minute-book', 'selling-business', 'roles']
    },
    {
        key: 'planning',
        label: 'I want to look after my family’s future',
        detail: 'A will, an executor, powers of attorney',
        area: 'wills-estate',
        situations: ['write-a-will', 'executor', 'capacity']
    },
    {
        key: 'loss',
        label: 'Someone close to me has died',
        detail: 'Probate, an estate, a will that needs reading',
        area: 'wills-estate',
        situations: ['after-a-death', 'handwritten', 'poa-sale']
    },
    {
        key: 'unsure',
        label: 'I’m not sure yet',
        detail: 'Tell us a little and we’ll work it out with you',
        area: null,
        situations: []
    }
];

export const audiences = [
    { key: 'me', label: 'Me' },
    { key: 'family', label: 'Someone in my family' },
    { key: 'business', label: 'My business' }
];

export const timings = [
    { key: 'deadline', label: 'Urgently. There’s a court date or a deadline.' },
    { key: 'soon', label: 'In the next few weeks' },
    { key: 'planning', label: 'No rush. I’m planning ahead.' }
];

export const getReason = (key) => reasons.find(r => r.key === key);
