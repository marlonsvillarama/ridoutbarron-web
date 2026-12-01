<script>
// @ts-nocheck
    import Hero from "#lib/components/page/hero.svelte";
    import { office } from "#lib/office.js";
    import ContactForm from "#lib/components/form/contact-form.svelte";
    import LinkList from "#lib/components/guide/link-list.svelte";
    import NewToWorking from "#lib/components/page/new-to-working.svelte";
    import Advice from "#lib/components/page/advice.svelte";

    let { data } = $props();
    let person = $derived(data.person);
    let Content = $derived(data.content);
    // the bio's contact form starts on the person's main area: set in team.js, else their first listed one
    let primaryArea = $derived(data.areas.find(a => a.id === person.primaryArea) ?? data.areas[0]);
    // the practice areas each person works in, lawyers and staff alike
    let showAreas = $derived(data.areas.length > 0);
</script>

<svelte:head>
	<title>{person.name}, {person.role} | Ridout Barron</title>
	<meta name="description" content="{person.name} is {person.role} at Ridout Barron, Barristers & Solicitors in Calgary." />
</svelte:head>

<Hero
    background="/images/page/lion-bridge.avif"
    title={person.name}
    description={person.role}
    size="compact"
/>

<!-- The firm's lattice, a short strip along the top edge, gone before the text. -->
<div class="body pattern">
<div class="container person">
    <nav class="back" aria-label="Breadcrumb">
        <a href="/team"><i class="ph ph-arrow-left" aria-hidden="true"></i> <span>The team</span></a>
    </nav>

    <div class="layout">
        <figure class="portrait">
            <img src={person.image} alt="Portrait of {person.name}" width="600" height="900" />
        </figure>

        <div class="body">
            {#if showAreas}
                <div class="areas">
                    <h2 class="visually-hidden">Practice areas</h2>
                    <ul>
                        {#each data.areas as area (area.id)}
                            <li><a href="/expertise/{area.id}">{area.label}</a></li>
                        {/each}
                    </ul>
                </div>
            {/if}

            <div class="bio">
                <Content />
            </div>

            <!-- Every message goes to the firm's shared inbox; the form is set to this person's main area. -->
            <section class="ask" aria-labelledby="ask-heading">
                <h2 id="ask-heading">Have a question for our team?</h2>
                <p>Tell us briefly what’s going on. A member of our team will be in touch shortly.</p>
                <div class="card">
                    <ContactForm catalog={data.catalog} variant="short" area={primaryArea?.id ?? ''} />
                </div>
                <p class="call">
                    Prefer to talk? Call <a href={office.phoneHref}>{office.phoneShort}</a>, {office.hoursShort}.
                </p>
            </section>
        </div>

        <!-- The sidebar: guides from the person's practice areas, then the two ways in for anyone unsure. -->
        <aside>
            <LinkList title="Related guides" items={data.guides} />
            <NewToWorking variant="link" />
            <Advice />
        </aside>
    </div>

    <nav class="siblings" aria-label="More of the team">
        <a href={data.prev.link} class="prev">
            <i class="ph ph-arrow-left" aria-hidden="true"></i>
            <span><small>Previous</small>{data.prev.name}</span>
        </a>
        <a href={data.next.link} class="next-person">
            <span><small>Next</small>{data.next.name}</span>
            <i class="ph ph-arrow-right" aria-hidden="true"></i>
        </a>
    </nav>
</div>
</div>

<style>
    /* the shared .pattern layer (static/styles/v2.css), with the seamless tile, anchored top-right */
    .body {
        position: relative;
        isolation: isolate;
        margin-top: calc(-1 * var(--section-space));   /* cancels the banner's margin-bottom: the lattice meets the photo */
        padding-top: var(--section-space);             /* …and puts the same gap back inside */
        --pattern-color: var(--accent);
        --pattern-opacity: 0.2;
        --pattern-position: 100% 0;
        /* a short strip along the top: the sidebar fills the corner below it */
        --pattern-fade: radial-gradient(ellipse 80% 150px at 100% 0%, #000 0%, transparent 100%);
    }
    .person {
        margin: 0 auto;
        padding-bottom: var(--section-space);
    }
    .back { margin-bottom: 2rem; }
    .back > a {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--accent-ink);
        font-weight: 600;
        text-decoration: none;
        padding: 0.25rem 0;
    }
    /* only the words underline, never the arrow */
    .back > a:hover > span { text-decoration: underline; text-underline-offset: 0.2em; }

    .layout {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2.5rem;
    }
    /* two columns: the portrait, then the bio with the sidebar under it */
    @media (min-width: 50rem) {
        .layout {
            grid-template-columns: minmax(16rem, 24rem) minmax(0, 40rem);
            gap: clamp(2.5rem, 5vw, 5rem);
            align-items: start;
        }
        .portrait {
            grid-row: 1 / span 2;
            position: sticky;
            top: 7rem;
        }
    }
    /* three columns once the bio keeps a comfortable measure (about 28rem) beside both */
    @media (min-width: 86rem) {
        .layout {
            grid-template-columns: minmax(16rem, 24rem) minmax(0, 40rem) minmax(15rem, 19rem);
            gap: clamp(2rem, 3.5vw, 4rem);
            justify-content: space-between;
        }
        .portrait { grid-row: auto; }
    }
    /* wide screens: a larger portrait, the sidebar a little narrower to make room */
    @media (min-width: 90rem) {
        .layout {
            grid-template-columns: minmax(16rem, 28rem) minmax(0, 40rem) minmax(15rem, 18rem);
            gap: clamp(2rem, 3vw, 4rem);
        }
    }
    aside {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
    }
    .portrait > img {
        display: block;
        width: 100%;
        max-width: 28rem;
        height: auto;
        aspect-ratio: 2 / 3;
        object-fit: cover;
        border-radius: 0.5rem;
    }

    .areas > ul {
        list-style: none;
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.75rem;
    }
    .areas a {
        display: inline-block;
        border: 1px solid var(--accent-lighter);
        border-radius: 3rem;
        color: var(--accent-ink-hover);
        font-size: 0.9375rem;
        font-weight: 500;
        padding: 0.5rem 1rem;
        text-decoration: none;
        transition: background-color 150ms ease, border-color 150ms ease;
    }
    .areas a:hover {
        background-color: var(--accent-very-light);
        border-color: var(--accent-ink);
    }

    .bio :global(p) {
        color: var(--darker);
        font-size: 1.0625rem;
        line-height: 1.75;
        margin-bottom: 1.125rem;
    }
    .bio :global(p:first-child) {
        color: var(--darkest);
        font: 500 1.375rem/1.5 var(--font-serif);
        margin-bottom: 1.5rem;
    }

    /* The short form under the bio: a gold rule, the heading, then the form on a white card. */
    .ask {
        margin-top: 3rem;
        padding-top: 2rem;
        border-top: 2px solid var(--accent);
    }
    .ask > h2 {
        font: 500 clamp(1.5rem, 2.5vw, 1.875rem)/1.25 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.5rem;
    }
    .ask > p {
        color: var(--dark);
        line-height: 1.65;
        margin-bottom: 1.5rem;
    }
    .ask > .card {
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 1rem;
        padding: clamp(1.25rem, 3vw, 2rem);
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.06);
    }
    .ask > p.call {
        margin: 1.25rem 0 0;
        font-size: 0.9375rem;
    }
    .ask > p.call > a {
        color: var(--accent-ink);
        font-weight: 600;
        white-space: nowrap;
        text-underline-offset: 0.2em;
    }

    .siblings {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-top: 4rem;
        padding-top: 1.5rem;
        border-top: 1px solid var(--accent-lightest);
    }
    .siblings > a {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--darkest);
        font-weight: 600;
        text-decoration: none;
        padding: 0.5rem 0;
    }
    .siblings > a:hover { color: var(--accent-ink); }
    .siblings span {
        display: flex;
        flex-direction: column;
    }
    .siblings .next-person span { text-align: right; }
    .siblings small {
        font-size: 0.8125rem;
        font-weight: 500;
        color: var(--text-muted);
    }
</style>
