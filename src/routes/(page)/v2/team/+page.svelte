<script>
    // @ts-nocheck
    import Hero from "#lib/components/hero.svelte";
    import Advice from "#lib/components/page/advice.svelte";
    import NewToWorking from "#lib/components/page/new-to-working.svelte";
    import { team } from "#lib/team.js";

    // Lawyers lead, in large cards; staff follow in compact cards.
    const lawyers = team.filter(p => p.group === 'lawyers');
    const staff = team.filter(p => p.group === 'staff');
</script>

<!--
  Version 2 of /team, for comparison: the practice-area pages' full-screen hero on its dark ground,
  running into the intro on charcoal. Everything from Our Lawyers down is as on /team.
-->
<svelte:head>
	<title>Ridout Barron - Barristers & Solicitors | Meet The Team</title>
    <meta name="robots" content="noindex" />
</svelte:head>

<Hero
    title={['Meet The Team']}
    blurb="A small, dedicated team that works directly with you from first meeting to final resolution"
    media="ground"
    cta="Meet our lawyers"
    ctaHref="#team"
    callLabel="Call"
/>

<div class="page-main v2">
    <!-- The intro, on the charcoal the hero fades into. -->
    <section id="intro" class="screen on-dark pattern" aria-label="About our team">
        <div class="container">
            <p class="summary">
                At Ridout Barron, our barristers and solicitors are easy to work with and will try to find creative solutions to our clients' problems.
            </p>
            <p class="more">
                As a small firm, we keep things personal. You'll work directly with the lawyers handling your file, not get passed down a chain. Meet the people behind the practice and the experience they bring to every client. Throughout our history, we have maintained our principles of integrity, quality, and flexibility. Our clients' success has always been our first priority.
            </p>
        </div>
    </section>
</div>

<div class="page-main container" id="team">
    <div class="content">
        <section class="people">
            <div class="group">
                <h2>Our Lawyers</h2>
                <ul class="lawyers">
                    {#each lawyers as person (person.slug)}
                        <li>
                            <a class="person" href={person.link} id={person.slug}>
                                <span class="photo">
                                    <img src={person.image} alt="Portrait of {person.name}" width="1200" height="1800" loading="lazy" />
                                </span>
                                <span class="details">
                                    <span class="name"><span>{person.name}</span></span>
                                    <span class="role">{person.role}</span>
                                    <span class="read" aria-hidden="true">Read profile <i class="ph ph-arrow-right"></i></span>
                                </span>
                            </a>
                        </li>
                    {/each}
                </ul>
            </div>

            <div class="group">
                <h2>Our Staff</h2>
                <ul class="staff">
                    {#each staff as person (person.slug)}
                        <li>
                            <a class="person" href={person.link} id={person.slug}>
                                <span class="photo">
                                    <img src={person.image} alt="Portrait of {person.name}" width="1200" height="1800" loading="lazy" />
                                </span>
                                <span class="details">
                                    <span class="name"><span>{person.name}</span></span>
                                    <span class="role">{person.role}</span>
                                </span>
                            </a>
                        </li>
                    {/each}
                </ul>
            </div>
        </section>
    </div>
    <aside>
        <Advice />
        <NewToWorking variant="link" />
    </aside>
</div>

<style>
    /* ── The intro, on the charcoal the hero ends in, so the two read as one dark opening ── */
    #intro {
        background-color: var(--charcoal);
        color: var(--white);
        position: relative;
        isolation: isolate;
        /* the firm's lattice, faint (as on the practice-area pages), in the open space beside the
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
    #team {
        display: flex;
        flex-direction: column;
        gap: 3rem;
        margin: 0 auto;
        padding: var(--section-space) 0;
        scroll-margin-top: 5rem;   /* the hero's button lands here, clear of the fixed header */
    }
    @media (min-width: 80rem) {
        #team {
            flex-direction: row;
            align-items: flex-start;
            gap: 5rem;
        }
    }
    #team > .content {
        flex: 1;
        min-width: 0;
    }
    section {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4rem;
    }
    section > .group > h2 {
        font: 700 2rem var(--font-serif);
        margin-bottom: 1.25rem;
    }

    /* Lawyers: large cards, the photo whole and the words beneath it. */
    .lawyers {
        list-style: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem 1.5rem;
    }
    @media (min-width: 36rem) {
        .lawyers { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 60rem) {
        .lawyers { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    /* Staff: the same card, compact. */
    .staff {
        list-style: none;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 2rem 1.25rem;
    }
    @media (min-width: 36rem) {
        .staff { grid-template-columns: repeat(3, minmax(0, 12rem)); }
    }
    .lawyers > li,
    .staff > li { display: flex; }

    .person {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        color: inherit;
        text-decoration: none;
        scroll-margin-top: 6rem;
        border-radius: 0.5rem;
    }
    .person:focus-visible { outline-offset: 6px; }
    .person .photo {
        display: block;
        aspect-ratio: 4 / 5;
        border-radius: 0.5rem;
        overflow: hidden;
        background-color: var(--accent-lightest);
    }
    .person .photo > img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 20%;
        transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .person:hover .photo > img,
    .person:focus-visible .photo > img { transform: scale(1.03); }
    .person .details {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
    }
    .person .name {
        font: 500 1.375rem/1.25 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--darkest);
        text-wrap: balance;
    }
    /* the gold underline draws on hover and focus */
    .person .name > span {
        background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 1px no-repeat;
        transition: background-size 300ms ease;
    }
    .person:hover .name > span,
    .person:focus-visible .name > span { background-size: 100% 1px; }
    .person .role {
        color: var(--text-muted);
        font-size: 0.9375rem;
        line-height: 1.45;
        text-wrap: balance;
    }
    .person .read {
        margin-top: auto;
        padding-top: 0.875rem;
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        color: var(--accent-ink);
        font-weight: 600;
        font-size: 0.9375rem;
    }
    .person .read > i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .person:hover .read > i,
    .person:focus-visible .read > i { transform: translateX(4px); }
    .staff .person { gap: 0.75rem; }
    .staff .person .name { font-size: 1.0625rem; line-height: 1.3; }
    .staff .person .role { font-size: 0.875rem; }
    @media (prefers-reduced-motion: reduce) {
        .person .photo > img, .person .name > span, .person .read > i { transition: none; }
        .person:hover .photo > img, .person:focus-visible .photo > img,
        .person:hover .read > i, .person:focus-visible .read > i { transform: none; }
    }

    #team > aside {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
        position: sticky;
        top: 6rem;
    }
    @media (min-width: 60rem) {
        #team > aside {
            flex-direction: row;
            gap: 3rem;
        }
    }
    @media (min-width: 60rem) and (max-width: 79.99rem) {
        #team > aside > :global(*) { flex: 1; }
    }
    @media (min-width: 80rem) {
        #team > aside {
            flex-direction: column;
            flex: 0 0 22rem;
        }
    }
</style>
