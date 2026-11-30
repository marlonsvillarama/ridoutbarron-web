/*
 * Situations for /expertise2, written in the client's own words.
 *
 * DRAFT COPY, PENDING THE FIRM'S APPROVAL. Facts are restated only from the
 * firm's own guide articles (src/content/posts) and practice-area pages;
 * nothing here promises an outcome, a fee or a response time.
 *
 * id      stable slug, used as the page hash (#served) and in ?situation=
 * area    a practice-area id from expertise.js
 * people  team slugs to show, most relevant first (defaults to the area's people)
 * guide   a post slug from src/content/posts, or null
 * steps   exactly three; step 1 is something the visitor can do this week
 */
export const situations = [
    // ── Civil Litigation ───────────────────────────────────────────────
    {
        id: 'served',
        area: 'civil-litigation',
        question: "I’ve just been served with papers. What do I do?",
        answer: "Being sued doesn’t mean the other side has proven anything. It means a process has started, and you have a limited time to respond.",
        steps: [
            'Write down the date and how you were served. If you were served in Alberta, you generally have 20 days to respond.',
            'Gather the contracts, emails, invoices and photos that relate to the dispute.',
            "Talk to us before the deadline, even if you haven’t decided what you want to do."
        ],
        guide: 'what-happens-after-you-are-served-with-a-lawsuit'
    },
    {
        id: 'unpaid',
        area: 'civil-litigation',
        question: "A customer won’t pay what they owe us.",
        answer: "Not every dispute belongs in court. Depending on what you need, negotiation, mediation or a settlement may get you there faster.",
        steps: [
            'Pull together the contract or quote, the invoices, and every message about the debt.',
            'Note what you want most: the money, the relationship, or simply an end to it.',
            "Send us a short summary so we can tell you which options are realistic."
        ],
        guide: 'our-civil-litigation-philosophy'
    },
    {
        id: 'lease',
        area: 'civil-litigation',
        question: "We’re in a dispute with our landlord.",
        answer: "Commercial lease disputes can affect your whole business. We act for landlords and tenants, and the lease itself is where every answer starts.",
        steps: [
            'Find the signed lease and any amendments, renewals or side letters.',
            'Keep a dated record of what happened and what has been said, in writing where possible.',
            "Talk to us before you withhold rent, change the locks or walk away."
        ],
        guide: 'our-civil-litigation-philosophy'
    },
    {
        id: 'deal-fell-apart',
        area: 'civil-litigation',
        question: "A property deal fell apart and the other side won’t close.",
        answer: 'Disputes between buyers and sellers, over mortgages, developments or title defects, are part of our litigation practice.',
        steps: [
            'Gather the purchase contract, condition waivers and every message about the closing.',
            'Write down the dates: when conditions were removed and when closing was due.',
            'Send it to us so we can review where you stand and what each side can still do.'
        ],
        guide: null
    },
    {
        id: 'fraud',
        area: 'civil-litigation',
        question: "I think I’ve been defrauded.",
        answer: "We act for people who believe they are victims of fraud, and for people accused of it. Acting early helps protect what can still be recovered.",
        steps: [
            'Keep every record you have: statements, receipts, messages and contracts. Do not delete anything.',
            'Write down a timeline of what happened while it is fresh.',
            'Contact us before you confront anyone involved.'
        ],
        guide: null
    },
    {
        id: 'worth-fighting',
        area: 'civil-litigation',
        question: "I’m in a dispute and don’t know if it’s worth fighting.",
        answer: 'The strength of your position matters, but so do the cost, the time involved and what is at stake. A first consultation weighs all of it.',
        steps: [
            'Collect the documents that explain the dispute: contracts, letters, court papers.',
            'Write down what a good outcome would look like for you.',
            "Book a consultation. We’ll ask for the documents ahead of time so the meeting can focus on your options."
        ],
        guide: 'what-to-expect-in-your-initial-consultation'
    },
    {
        id: 'gone-quiet',
        area: 'civil-litigation',
        question: 'Our lawsuit has gone quiet. Is something wrong?',
        answer: "Litigation rarely moves in a straight line. Quiet stretches are normal while documents are exchanged or the next step is still some way off.",
        steps: [
            'Write down what has changed since you last spoke with your lawyer.',
            'Keep any new documents or correspondence together in one place.',
            'Ask us where the file stands and what the next procedural step is.'
        ],
        guide: 'how-to-avoid-litigation-limbo'
    },

    // ── Corporate & Commercial ─────────────────────────────────────────
    {
        id: 'partner-agreement',
        area: 'corporate-commercial',
        question: 'My business partner and I want to put things in writing.',
        answer: 'A shareholder agreement sets out who owns what, who decides what, and what happens if one of you wants out. It is much easier to agree while things are going well.',
        steps: [
            'List who owns which shares today, and who does what day to day.',
            'Talk with your partner about the hard cases: leaving, selling, disagreeing, dying.',
            'Bring us those notes and we will turn them into an agreement.'
        ],
        guide: 'shareholders-directors-officers-whats-the-difference'
    },
    {
        id: 'incorporate',
        area: 'corporate-commercial',
        question: "We’re starting a company. Alberta or federal?",
        answer: 'If you will operate mainly in Alberta, a provincial corporation is often simpler. Federal incorporation can suit businesses in several provinces, but it does not replace provincial registration.',
        steps: [
            'Write down where you expect to do business in the next few years.',
            'Shortlist two or three names you would like to use.',
            'Talk to us about which route fits and what registrations follow.'
        ],
        guide: 'federal-vs-provincial-registration'
    },
    {
        id: 'buying-business',
        area: 'corporate-commercial',
        question: "I’m buying a business and worried about what comes with it.",
        answer: "Whether you buy the assets or the shares decides what you inherit. With a share purchase, the company’s debts, contracts and history generally come with it.",
        steps: [
            'Ask the seller for the latest financial statements and a list of key contracts.',
            "Note anything you don’t want to take on: debts, leases, equipment, disputes.",
            'Send us the offer before you sign, so due diligence happens first.'
        ],
        guide: 'buying-a-business-without-buying-its-baggage'
    },
    {
        id: 'minute-book',
        area: 'corporate-commercial',
        question: 'Our minute book is a mess, and now someone needs it.',
        answer: 'Unsigned resolutions, outdated filings and missing share certificates are common, and many of them can be fixed.',
        steps: [
            'Find the minute book and your latest Corporate Registry filings.',
            'Note what has changed that the book does not show: directors, shareholders, addresses.',
            'Send it to us to compare against your filings and bring it back into line.'
        ],
        guide: 'common-minute-book-problems-and-how-to-fix-them'
    },
    {
        id: 'roles',
        area: 'corporate-commercial',
        question: "Who’s actually a director, an officer or a shareholder here?",
        answer: 'One person can hold all three roles, but they are not interchangeable. Shareholders own, directors govern, and officers manage day to day.',
        steps: [
            'Check your minute book and registry filings for who holds each role today.',
            'Write down who actually makes which decisions in practice.',
            'Talk to us if the two lists do not match.'
        ],
        guide: 'shareholders-directors-officers-whats-the-difference'
    },
    {
        id: 'selling-business',
        area: 'corporate-commercial',
        question: "We’re selling our business.",
        answer: 'Business and asset sales are a core part of our corporate practice. Buyers will look closely at your records, so getting them in order early helps.',
        steps: [
            'Make sure your minute book and filings are current.',
            'List the contracts, leases and equipment that would transfer with the business.',
            'Talk to us before you sign a letter of intent.'
        ],
        guide: 'buying-a-business-without-buying-its-baggage'
    },

    // ── Real Estate ────────────────────────────────────────────────────
    {
        id: 'first-home',
        area: 'real-estate',
        question: "We’re buying our first home.",
        answer: 'Between an accepted offer and your name on title there are several legal and financial steps. We handle most of them behind the scenes.',
        steps: [
            'Once your conditions are removed, send us the final purchase agreement.',
            'Ask your lender to send mortgage instructions to our office.',
            'Book a signing appointment with us about a week before possession.'
        ],
        guide: 'buying-a-home-in-alberta-a-step-by-step-legal-guide'
    },
    {
        id: 'rpr',
        area: 'real-estate',
        question: 'The buyer wants a Real Property Report.',
        answer: "An RPR shows your property’s boundaries and visible improvements. In Calgary, sellers may also need a Certificate of Compliance from the City.",
        steps: [
            'Look for an existing RPR in your purchase or closing papers.',
            'Note anything added or changed since it was prepared: a deck, fence, garage or addition.',
            'Send it to us so we can tell you whether it needs updating.'
        ],
        guide: 'what-is-a-real-property-report'
    },
    {
        id: 'change-title',
        area: 'real-estate',
        question: 'I want to add someone to our title, or take someone off.',
        answer: 'Changing ownership generally needs a Transfer of Land signed by the current owners. If there is a mortgage, your lender usually has a say first.',
        steps: [
            'Call your lender and ask whether they will allow the change.',
            'Note who is on title now and who should be on it afterwards.',
            "Once your lender confirms, we’ll prepare and register the transfer."
        ],
        guide: 'adding-or-removing-someone-from-title'
    },
    {
        id: 'poa-sale',
        area: 'real-estate',
        question: "I’m selling a parent’s home under a power of attorney.",
        answer: "Before the sale, our estates lawyers review the power of attorney to confirm it gives you enough authority. We need the original document.",
        steps: [
            'Find the original power of attorney, not a copy.',
            'Check whether it only takes effect after an event, such as your parent losing capacity.',
            'Bring it to us early so the review does not hold up the sale.'
        ],
        guide: 'selling-a-property-by-power-of-attorney',
        people: ['jacqui', 'robin', 'rana']
    },
    {
        id: 'commercial-property',
        area: 'real-estate',
        question: "We’re buying or leasing space for our business.",
        answer: 'We act on commercial purchases, sales, financing and leases, for buyers, landlords, tenants and lenders.',
        steps: [
            'Get the draft offer or lease from the other side or your realtor.',
            'List the terms that matter most to you: length, rent, use, renewals.',
            'Send it to us before you sign or waive conditions.'
        ],
        guide: null
    },
    {
        id: 'refinance',
        area: 'real-estate',
        question: "We’re refinancing our mortgage.",
        answer: 'Refinancing involves new mortgage documents and registrations at Land Titles. Your lender sets much of the timeline.',
        steps: [
            'Confirm the new terms and the funding date with your lender.',
            'Ask your lender to send instructions to our office.',
            "Book a time to sign once we’ve prepared the documents."
        ],
        guide: null
    },

    // ── Wills & Estates ────────────────────────────────────────────────
    {
        id: 'after-a-death',
        area: 'wills-estate',
        question: "Mum passed away and we don’t know where to start.",
        answer: "In Alberta, a grant from the court confirms who can deal with an estate. Whether you need one depends on the Will and on what the person owned.",
        steps: [
            'Find the Will, if there is one, and note who is named as executor.',
            'Make a rough list of assets: bank accounts, investments, property, debts.',
            "Call us. We’ll explain whether a grant is needed and which kind."
        ],
        guide: 'grants-probate-vs-administration'
    },
    {
        id: 'write-a-will',
        area: 'wills-estate',
        question: 'I need to write or update my will.',
        answer: 'Alberta recommends every adult have three documents: a Will, a Power of Attorney and a Personal Directive. A Will is worth reviewing after any big life change.',
        steps: [
            'List the people who depend on you and what you own.',
            'Think about who you trust to act as executor, and an alternate.',
            'Book a meeting and we will draft all three documents together.'
        ],
        guide: 'estate-documents-a-comprehensive-guide'
    },
    {
        id: 'handwritten',
        area: 'wills-estate',
        question: 'Dad wrote his own will by hand. Is it valid?',
        answer: "A handwritten (holograph) Will can be valid in Alberta if it is entirely in the person’s own handwriting and signed. Whether it is clear and complete is another question.",
        steps: [
            'Keep the original safe. Do not write on it, staple it or alter it.',
            'Note where and when it was found, and who was there.',
            'Bring it to a lawyer to review before anyone acts on it.'
        ],
        guide: 'are-handwritten-wills-valid'
    },
    {
        id: 'executor',
        area: 'wills-estate',
        question: 'Who should I name as my executor?',
        answer: 'A good executor is organized, trustworthy and calm with family. They do not need to live in Alberta, but someone close by makes some things easier.',
        steps: [
            'List two or three people you would trust with paperwork and family.',
            'Ask your first choice whether they are willing to take it on.',
            'Name an alternate too, and update your Will with us.'
        ],
        guide: 'the-right-person-for-the-job-choosing-your-executor'
    },
    {
        id: 'capacity',
        area: 'wills-estate',
        question: "What happens if I can’t make decisions for myself?",
        answer: 'A Power of Attorney covers your finances and a Personal Directive covers personal and health decisions. Without a Power of Attorney, someone may have to apply to Court to manage your finances.',
        steps: [
            'Think about who you would trust with money, and who with health and care decisions.',
            'Talk to them about your wishes now, while it is easy.',
            'Book a meeting to put both documents in place.'
        ],
        guide: 'estate-documents-a-comprehensive-guide'
    }
];

export const getSituation = (id) => situations.find(s => s.id === id);

/*
 * Order for the unfiltered view: interleaved by situation, most urgent and most
 * common first, so the page never reads as a category directory.
 */
const ORDER = [
    'served', 'after-a-death', 'first-home', 'unpaid', 'partner-agreement', 'rpr',
    'write-a-will', 'buying-business', 'deal-fell-apart', 'handwritten', 'change-title', 'lease',
    'incorporate', 'poa-sale', 'capacity', 'fraud', 'minute-book', 'executor',
    'commercial-property', 'worth-fighting', 'selling-business', 'refinance', 'gone-quiet', 'roles'
];
export const situationsByUrgency = ORDER.map(getSituation).filter(Boolean);

/* Guide titles as they read inside a panel: sentence case, proper nouns kept. */
export const guideLabels = {
    'what-happens-after-you-are-served-with-a-lawsuit': 'What happens after you are served with a lawsuit',
    'our-civil-litigation-philosophy': 'Our civil litigation philosophy',
    'what-to-expect-in-your-initial-consultation': 'What to expect in your initial consultation',
    'how-to-avoid-litigation-limbo': 'How to avoid litigation limbo',
    'shareholders-directors-officers-whats-the-difference': 'Shareholders, directors and officers: what’s the difference?',
    'federal-vs-provincial-registration': 'Federal vs. provincial registration',
    'buying-a-business-without-buying-its-baggage': 'Buying a business without buying its baggage',
    'common-minute-book-problems-and-how-to-fix-them': 'Common minute book problems and how to fix them',
    'buying-a-home-in-alberta-a-step-by-step-legal-guide': 'Buying a home in Alberta: a step-by-step legal guide',
    'what-is-a-real-property-report': 'What is a Real Property Report?',
    'adding-or-removing-someone-from-title': 'Adding or removing someone from title',
    'selling-a-property-by-power-of-attorney': 'Selling a property by Power of Attorney',
    'grants-probate-vs-administration': 'Grants: probate vs. administration',
    'estate-documents-a-comprehensive-guide': 'Estate documents: a comprehensive guide',
    'are-handwritten-wills-valid': 'Are handwritten Wills valid?',
    'the-right-person-for-the-job-choosing-your-executor': 'Choosing your executor'
};
