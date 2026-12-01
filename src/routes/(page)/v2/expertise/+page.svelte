<script>
// @ts-nocheck

    import Hero from "#lib/components/hero.svelte";
    import Featured from "#lib/components/guide/featured.svelte";
    import { practiceAreas } from "#lib/expertise.js";
    import { office } from "#lib/office.js";
    import ContactForm from "#lib/components/form/contact-form.svelte";

    let { data } = $props();
    const featuredArticles = data.posts.filter(d => d.featured === true).slice(0, 3);

    const topics = practiceAreas;
</script>

<!--
  Version 2 of /expertise, for comparison: the practice-area pages' full-screen hero on its dark
  ground, running into the intro on charcoal. Everything from Practice Areas down is as on /expertise.
-->
<svelte:head>
	<title>Ridout Barron - Barristers & Solicitors | Our Expertise</title>
    <meta name="robots" content="noindex" />
    <meta name="page-type" content="service" />
    <meta name="site-kind" content="other" />
</svelte:head>

<Hero
    title={['Our Expertise']}
    blurb="Focused legal counsel for the moments that matter most in your life and business"
    media="ground"
    cta="Explore practice areas"
    ctaHref="#areas"
    callLabel="Call"
/>

<div class="page-main v2">
    <!-- The intro, on the charcoal the hero fades into. -->
    <section id="intro" class="screen on-dark pattern" aria-label="About our practice">
        <div class="container">
            <p class="summary">
                At Ridout Barron, our clients’ success is our priority. We understand that spending money and time on legal help is something most people wish to avoid. We strive to give our clients excellent value for the time and money they invest.
            </p>
            <p class="more">
                Every legal matter is personal to the people involved. Our practice areas reflect years of work alongside Calgary individuals, families, and businesses. Whatever brings you to us, you can expect clear advice, practical strategy, and a team that knows Alberta law and the local courts.
            </p>
        </div>
    </section>
</div>

<div class="page-main container" id="expertise">
    <section class="areas" id="areas" aria-labelledby="areas-heading">
        <h2 id="areas-heading">Practice Areas</h2>
        <ul class="tabs">
            {#each topics as topic}
                <li>{@render Topic(topic)}</li>
            {/each}
        </ul>
    </section>

    <section class="featured">
        <h2>Featured Articles</h2>
        <div class="row">
            {#each featuredArticles as article}
                <Featured {...article} />
            {/each}
        </div>
    </section>

    <!-- Two ways forward for someone who isn't sure: a few questions, or a message in their own words. -->
    <section class="next" aria-labelledby="next-heading">
        <div class="intro">
            <h2 id="next-heading">Not sure where your matter fits?</h2>
            <p>Tell us briefly what's going on. A member of our team will be in touch shortly to talk through your options.</p>
            <div class="finder">
                <p>Not sure who you need? Answer a few questions and we’ll point you to the right person.</p>
                <a href="/services"><span>Find the right lawyer</span> <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
            </div>
            <p class="call">Prefer to talk? Call <a href={office.phoneHref}>{office.phoneShort}</a>, {office.hoursShort}.</p>
        </div>
        <div class="card">
            <ContactForm catalog={data.catalog} variant="short" />
        </div>
    </section>

</div>

{#snippet Topic(topic)}
    <a href="/expertise/{topic.id}" class="topic">
        <h3 class="title">{topic.label}</h3>
        <p class="lede">{topic.lede}</p>
        <span class="view">
            Explore {topic.label}
            <i class="ph ph-arrow-right" aria-hidden="true"></i>
        </span>
    </a>
{/snippet}

<style>
    /* ── The intro, on the charcoal the hero ends in, so the two read as one dark opening ── */
    #intro {
        background-color: var(--charcoal);
        color: var(--white);
        position: relative;
        isolation: isolate;
        /* the firm's lattice, faint (as on the practice-area pages), in the open space under the
           centred text, at the lower right; on a phone, a strip at the top-right corner */
        --pattern-opacity: 0.07;
        --pattern-fade: radial-gradient(ellipse 35% 80% at 100% 100%, #000 0%, transparent 100%);
    }
    @media (max-width: 59.99rem) {
        #intro { --pattern-fade: radial-gradient(ellipse 80% 25% at 100% 0%, #000 0%, transparent 100%); }
    }
    /* one centred column, on the hero's centre line: the summary, then the paragraph under it */
    #intro > .container {
        margin: 0 auto;
        max-width: 48rem;
        display: grid;
        justify-items: center;
        gap: 1.5rem;
        text-align: center;
    }
    #intro .summary {
        font: 400 clamp(1.375rem, 2.2vw, 1.75rem)/1.4 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--white);
        text-wrap: balance;
    }
    #intro .more {
        color: var(--accent-lightest);
        font-size: 1.0625rem;
        line-height: 1.75;
        max-width: 60ch;
    }
    #expertise {
        display: flex;
        flex-direction: column;
        gap: 3rem;
        margin: var(--section-space) auto;
    }
    /* the hero's button lands here, clear of the fixed header */
    .areas { scroll-margin-top: 6.5rem; }
    .areas > h2,
    .featured > h2 {
        font: 700 clamp(1.5rem, 3vw, 2rem) var(--font-serif);
        color: var(--darkest);
        margin-bottom: 1.25rem;
    }
    .areas > .tabs {
        list-style: none;
        display: grid;
        grid-template-columns: 1fr;
        grid-auto-rows: 1fr;   /* every card in a row the same height */
        gap: 1.25rem;
    }
    @media (min-width: 40rem) {
        .areas > .tabs { grid-template-columns: 1fr 1fr; }
    }
    @media (min-width: 80rem) {
        .areas > .tabs { grid-template-columns: repeat(4, 1fr); }
    }
    .areas > .tabs > li { display: flex; }

    .featured > .row {
        display: flex;
        align-items: stretch;
        justify-content: space-between;
        flex-direction: column;
        gap: clamp(1rem, 3vw, 1.5rem);
        /* flex-wrap: wrap; */
    }
    @media (min-width: 40rem) {
        .featured > .row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            /* flex-wrap: nowrap; */
            /* gap: 3rem; */
        }
    }
    @media (min-width: 60rem) {
        .featured > .row {
            display: flex;
            flex-direction: row;
        }
    }

    .topic {
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 0.5rem;
        color: var(--darker);
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.5rem 1.5rem 1.25rem;
        text-decoration: none;
        transition: box-shadow 200ms ease, border-color 200ms ease, transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
        width: 100%;
        /* every card at least this tall; the grid's 1fr rows keep a row's cards the same height */
        min-height: 17rem;
        position: relative;
        isolation: isolate;
        overflow: hidden;
    }
    .topic > * {
        position: relative;
        z-index: 1;
    }
    /* The firm's lattice, as on the pages: the same tile, faded out from the bottom-right corner
       (the same treatment as the home page's practice cards). */
    .topic::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-color: var(--accent);
        opacity: 0.2;
        transition: opacity 300ms ease;
        -webkit-mask:
            radial-gradient(ellipse 85% 80% at 100% 100%, #000 0%, rgb(0 0 0 / 0.35) 50%, transparent 100%),
            var(--lattice-tile) 100% 100% / var(--lattice-size) repeat;
        -webkit-mask-composite: source-in;
        mask:
            radial-gradient(ellipse 85% 80% at 100% 100%, #000 0%, rgb(0 0 0 / 0.35) 50%, transparent 100%),
            var(--lattice-tile) 100% 100% / var(--lattice-size) repeat;
        mask-composite: intersect;
    }
    @supports not ((mask-image: url(x)) or (-webkit-mask-image: url(x))) {
        .topic::after { display: none; }
    }
    .topic:hover,
    .topic:focus-visible {
        border-color: var(--accent-lighter);
        box-shadow: 0 8px 24px -12px rgb(27 27 27 / 0.25);
        transform: translateY(-2px);
    }
    .topic:hover::after,
    .topic:focus-visible::after { opacity: 0.3; }
    .topic > .title {
        color: var(--darkest);
        font: 600 1.375rem var(--font-serif);
        line-height: 1.25;
    }
    .topic > .lede {
        font-size: 0.9375rem;
        line-height: 1.6;
        color: var(--dark);
    }
    .topic > .view {
        /* the link follows the summary, so all the words sit at the top and the ring has the lower half */
        margin-top: 0.25rem;
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--accent-ink);
        font-weight: 600;
        font-size: 0.9375rem;
    }
    .topic > .view > i {
        transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .topic:hover > .view > i {
        transform: translateX(4px);
    }
    /* The page's ending: the question and the two ways forward beside the short form. */
    .next {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2rem;
        margin-top: 1rem;
        padding-top: 2.5rem;
        border-top: 2px solid var(--accent);
    }
    @media (min-width: 60rem) {
        .next {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: clamp(3rem, 6vw, 6rem);
            align-items: start;
        }
    }
    .next h2 {
        font: 500 clamp(1.75rem, 3vw, 2.25rem)/1.2 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.75rem;
        text-wrap: balance;
    }
    .next .intro > p {
        color: var(--dark);
        line-height: 1.65;
        max-width: 40ch;
    }
    .next .finder {
        margin-top: 2rem;
        padding: 1.25rem 1.5rem;
        border-radius: 0.75rem;
        background-color: var(--accent-very-light);
        border: 1px solid var(--accent-lightest);
        display: grid;
        gap: 0.75rem;
    }
    .next .finder > p { color: var(--charcoal); line-height: 1.55; }
    .next .finder > a {
        justify-self: start;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--accent-ink);
        font-weight: 600;
        text-decoration: none;
    }
    .next .finder > a > span {
        text-decoration: underline;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.3em;
    }
    .next .finder > a:hover > span { text-decoration-color: currentColor; }
    .next .finder > a > i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .next .finder > a:hover > i { transform: translateX(3px); }
    .next .intro > p.call {
        margin-top: 1.5rem;
        font-size: 0.9375rem;
    }
    .next .intro > p.call > a {
        color: var(--accent-ink);
        font-weight: 600;
        white-space: nowrap;
        text-underline-offset: 0.2em;
    }
    .next > .card {
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 1rem;
        padding: clamp(1.25rem, 3vw, 2rem);
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.06);
    }
    @media (prefers-reduced-motion: reduce) {
        .next .finder > a > i { transition: none; }
        .next .finder > a:hover > i { transform: none; }
        .topic, .topic::after, .topic > .view > i { transition: none; }
        .topic:hover, .topic:focus-visible, .topic:hover > .view > i { transform: none; }
    }
</style>
