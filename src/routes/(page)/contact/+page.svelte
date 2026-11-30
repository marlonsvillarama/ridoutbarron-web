<script>
    import { onMount } from "svelte";
    import ContactForm from "#lib/components/form/contact-form.svelte";
    import Faq from "#lib/components/home/faq.svelte";
    import { office } from "#lib/office.js";

    let { data } = $props();

    /*
     * Where every page on the site leads. Links arrive with the visitor's context:
     * ?area= (practice-area slug), ?situation= (situations.js id),
     * ?from= (guide post slug), ?for=me|family|business and ?urgent=1.
     * Messages go to the firm's shared inbox, so there is no ?person=: an old link that
     * carries one still opens the form, and the name is simply ignored.
     * The page is prerendered, so the query is read in the browser and the form is
     * re-created with it straight away, before anyone can type.
     */
    let context = $state({});
    let contextKey = $state('');

    onMount(() => {
        const q = new URLSearchParams(window.location.search);
        context = {
            area: q.get('area') ?? '',
            situation: q.get('situation') ?? '',
            from: q.get('from') ?? '',
            forWho: q.get('for') ?? '',
            urgent: q.get('urgent') === '1'
        };
        contextKey = q.toString();
    });

    const steps = [
        { title: 'We take the basics', text: 'Who you are, what’s happening and who else is involved, so we can run a conflict check.' },
        { title: 'You send what you have', text: 'Contracts, court papers, a Will, letters.' },
        { title: 'You meet your lawyer', text: 'A free first consultation, arranged by Microsoft Teams.' }
    ];
</script>

<svelte:head>
    <title>Contact Ridout Barron | Calgary lawyers</title>
    <meta name="description" content="Send Ridout Barron a few lines about what’s happening, or call 403-278-3730. Your first meeting with a lawyer is free." />
    <meta name="page-type" content="service" />
    <meta name="site-kind" content="other" />
</svelte:head>

<div class="page-main v2" id="contact">
    <section id="write" class="pattern" aria-labelledby="contact-heading">
        <div class="container">
            <div class="intro" data-enter>
                <h1 id="contact-heading">Tell us what’s going on</h1>
                <p class="lead">
                    A few lines is enough. A member of our team will read your message and be in touch shortly.
                    Your first meeting with a lawyer is free.
                </p>
            </div>

            <div class="layout">
                <div class="card" data-enter>
                    {#key contextKey}
                        <ContactForm catalog={data.catalog} {...context} />
                    {/key}
                </div>

                <aside>
                    <div class="next">
                        <h2>What happens next</h2>
                        <ol>
                            {#each steps as step, i}
                                <li>
                                    <span class="num" aria-hidden="true">{i + 1}</span>
                                    <div>
                                        <h3>{step.title}</h3>
                                        <p>{step.text}</p>
                                    </div>
                                </li>
                            {/each}
                        </ol>
                    </div>

                    <div class="call">
                        <h2>Can’t wait? Call us</h2>
                        <a class="phone" href={office.phoneHref}>
                            <i class="ph ph-phone" aria-hidden="true"></i>
                            {office.phoneShort}
                        </a>
                        <p>{office.hoursShort}</p>
                    </div>
                </aside>
            </div>
        </div>
    </section>

    <Faq more={{ text: 'New to working with a lawyer?', label: 'Browse our plain-language guides', href: '/guide' }} />

    <section id="visit" class="screen" aria-labelledby="visit-heading">
        <div class="container">
            <div class="details">
                <h2 id="visit-heading">Visit the office</h2>
                <dl>
                    <div>
                        <dt><i class="ph ph-map-pin" aria-hidden="true"></i>Address</dt>
                        <dd>
                            {office.street}<br />{office.city}
                            <a class="directions" href={office.directionsHref} target="_blank" rel="noopener">Get directions</a>
                        </dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-clock" aria-hidden="true"></i>Office hours</dt>
                        <dd>{office.days}<br />{office.hours}</dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-phone" aria-hidden="true"></i>Phone</dt>
                        <dd><a href={office.phoneHref}>{office.phone}</a></dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-envelope" aria-hidden="true"></i>Email</dt>
                        <dd><a href={office.emailHref}>{office.email}</a></dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-printer" aria-hidden="true"></i>Fax</dt>
                        <dd class="nowrap">{office.fax}</dd>
                    </div>
                </dl>
            </div>
            <div class="map">
                <iframe title="Map showing Ridout Barron at {office.street}, Calgary" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2508.6485585381924!2d-114.08197642300138!3d51.041111371711054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537170278fff30cd%3A0xf718434eeb109f71!2sRidout%20Barron!5e0!3m2!1sen!2snz!4v1790815414091!5m2!1sen!2snz" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>
    </section>
</div>

<style>
    /* The first screen: the form on a white card over the site's charcoal, so the
       header reads at the top and the form is the first thing on the page. */
    #write {
        background-color: var(--charcoal);
        color: var(--white);
        /* the site's section spacing, plus 5rem to clear the fixed header */
        padding: calc(var(--section-space) + 5rem) 0 var(--section-space);
        position: relative;
        isolation: isolate;
        /* The firm's lattice (the shared .pattern layer, static/styles/v2.css) in gold, in the open
           corner beside the heading, from the top edge; gone before the form and the aside. */
        --pattern-tile: url(/images/svg/1_edited.svg);
        --pattern-color: var(--accent);
        --pattern-opacity: 0.14;
        --pattern-size: clamp(260px, 24vw, 340px);
        --pattern-position: 100% 0;
        --pattern-fade: radial-gradient(ellipse 50% 520px at 100% 0%, #000 0%, rgb(0 0 0 / 0.35) 50%, transparent 100%);
    }
    @media (max-width: 51.99rem) {
        #write { --pattern-fade: radial-gradient(ellipse 100% 220px at 100% 0%, #000 0%, transparent 100%); }
    }
    #write > .container {
        margin: 0 auto;
        display: grid;
        gap: clamp(2rem, 4vw, 3rem);
    }
    h1 {
        font: 400 clamp(2.5rem, 5vw, 4rem)/1.08 var(--font-serif);
        color: var(--white);
        text-wrap: balance;
    }
    .lead {
        margin-top: 1rem;
        max-width: 52ch;
        color: var(--accent-lightest);
        font-size: 1.125rem;
        line-height: 1.6;
    }
    .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
        align-items: start;
    }
    @media (min-width: 60rem) {
        .layout {
            grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
            gap: clamp(3rem, 5vw, 5rem);
        }
    }
    .card {
        background-color: var(--white);
        color: var(--darkest);
        border-radius: 1rem;
        padding: clamp(1.5rem, 3vw, 2.5rem);
        box-shadow: 0 24px 48px rgb(0 0 0 / 0.22);
    }

    aside {
        display: grid;
        gap: 2.5rem;
    }
    @media (min-width: 60rem) {
        aside {
            position: sticky;
            top: 7rem;
            padding-top: 0.5rem;
        }
    }
    aside h2 {
        font: 500 1.25rem/1.3 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--white);
        margin-bottom: 1.25rem;
    }
    .next ol {
        list-style: none;
        display: grid;
        gap: 1.25rem;
    }
    .next li {
        display: grid;
        grid-template-columns: 2rem minmax(0, 1fr);
        gap: 1rem;
        align-items: start;
    }
    .num {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 50%;
        border: 1px solid var(--accent);
        color: var(--accent-on-dark);
        font: 500 0.9375rem/1 var(--font-serif);
    }
    .next h3 {
        font-size: 1rem;
        font-weight: 500;
        color: var(--white);
    }
    .next p {
        margin-top: 0.125rem;
        color: var(--accent-lightest);
        font-size: 0.9375rem;
        line-height: 1.55;
    }
    .call {
        padding-top: 2rem;
        border-top: 1px solid rgb(255 255 255 / 0.12);
    }
    .call h2 { margin-bottom: 0.5rem; }
    .phone {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        color: var(--white);
        font: 400 clamp(1.75rem, 2.5vw, 2.125rem)/1.2 var(--font-serif);
        letter-spacing: -0.02em;
        text-decoration: none;
    }
    .phone i { color: var(--accent-on-dark); font-size: 0.8em; }
    .phone:hover { color: var(--accent-on-dark); }
    .call p {
        margin-top: 0.375rem;
        color: var(--accent-lightest);
        font-size: 0.9375rem;
    }

    /* The page's entrance, once, on load. */
    [data-enter] {
        animation: contact-enter 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    .card[data-enter] { animation-delay: 120ms; }
    @keyframes contact-enter {
        from { opacity: 0; transform: translateY(12px); }
    }

    #visit {
        background-color: var(--white);
    }
    #visit > .container {
        margin: 0 auto;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
    }
    @media (min-width: 60rem) {
        #visit > .container {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: clamp(3rem, 6vw, 6rem);
            align-items: stretch;
        }
    }
    #visit h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        margin-bottom: 2rem;
    }
    dl {
        display: grid;
        gap: 1.5rem;
    }
    dt {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--text-muted);
    }
    dt i {
        color: var(--accent-ink);
        font-size: 1.125rem;
    }
    dd {
        margin-top: 0.25rem;
        padding-left: 1.625rem;
        color: var(--darkest);
        font-size: 1.0625rem;
        line-height: 1.55;
    }
    dd a {
        color: inherit;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.2em;
        overflow-wrap: break-word;
    }
    dd a:hover { color: var(--accent-ink); }
    dd .directions {
        display: block;
        width: max-content;
        margin-top: 0.25rem;
        color: var(--accent-ink);
        font-weight: 500;
    }
    .map {
        min-height: 22rem;
        border-radius: 0.75rem;
        overflow: hidden;
        background-color: var(--accent-lightest);
    }
    .map iframe {
        display: block;
        width: 100%;
        height: 100%;
        min-height: 22rem;
        border: 0;
    }
    .nowrap { white-space: nowrap; }

    @media (prefers-reduced-motion: reduce) {
        [data-enter] { animation: none; }
    }
</style>
