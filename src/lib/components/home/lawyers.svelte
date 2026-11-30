<script>
    import { getPerson } from "#lib/team.js";

    // One true line each, from the profiles in src/content/profiles.
    const lawyers = [
        {
            slug: 'peter',
            area: 'Partner · Civil litigation',
            fact: 'More than 30 years in litigation, before courts up to the Alberta Court of Appeal and the Federal Court of Appeal.'
        },
        {
            slug: 'jacqui',
            area: 'Partner · Wills and estates',
            fact: 'More than 35 years in wills and estates, and a third-generation Calgarian.'
        },
        {
            slug: 'lilian',
            area: 'Associate',
            fact: 'Joined in 2025 after three years helping clients with Student Legal Services of Edmonton.'
        }
    ].map(l => ({ ...l, ...getPerson(l.slug) }));
</script>

<section id="lawyers" class="screen" aria-labelledby="lawyers-heading">
    <div class="container">
        <div class="head">
            <h2 id="lawyers-heading">The lawyers you’ll work with</h2>
            <a class="more" href="/team">Meet the whole team</a>
        </div>

        <ul class="people">
            {#each lawyers as person}
                <li>
                    <a class="card" href={person.link}>
                        <span class="photo">
                            <img src={person.image} alt="Portrait of {person.name}" width="1200" height="1800" loading="lazy" />
                        </span>
                        <span class="body">
                            <span class="name">{person.name}</span>
                            <span class="area">{person.area}</span>
                            <span class="fact">{person.fact}</span>
                            <span class="bio">Read {person.first}’s bio</span>
                        </span>
                    </a>
                </li>
            {/each}
        </ul>
    </div>
</section>

<style>
    #lawyers {
        background-color: var(--off-white);
    }
    @media (min-width: 64rem) {
        :global(.page-main) > #lawyers { padding-block: 4rem; }
    }
    #lawyers > .container {
        margin: 0 auto;
    }
    .head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem 2rem;
        margin-bottom: 2rem;
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }
    .more {
        color: var(--accent-ink);
        font-weight: 500;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 0.3em;
        padding: 0.75rem 0;
    }
    .more:hover { color: var(--accent-ink-hover); }

    .people {
        list-style: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
    }
    @media (min-width: 40rem) {
        .people { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; }
    }
    @media (min-width: 64rem) {
        .people { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(2rem, 3vw, 3rem); }
    }
    .people > li { display: flex; }
    /* One light card per lawyer: the photograph flush at the top, the words padded below. */
    .card {
        flex: 1;
        display: flex;
        flex-direction: column;
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 0.5rem;
        overflow: hidden;
        color: inherit;
        text-decoration: none;
        transition: box-shadow 250ms ease;
    }
    .card:hover,
    .card:focus-visible {
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.1), 0 2px 6px rgb(27 27 27 / 0.06);
    }
    .photo {
        display: block;
        overflow: hidden;
        background-color: var(--accent-lightest);
        aspect-ratio: 4 / 5;
    }
    .photo img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 20%;
        /* At rest a warm, slightly muted tone that echoes the archival history photographs;
           on hover or focus the portrait eases back to full colour. */
        filter: saturate(0.72) sepia(0.12);
        transition: filter 400ms ease;
    }
    @media (min-width: 64rem) {
        /* tall, while the row with its padded text still fits one screen at 1440x900 */
        .photo { aspect-ratio: auto; height: min(46svh, 28rem); }
    }
    .card:hover .photo img,
    .card:focus-visible .photo img { filter: none; }
    .body {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
        padding: 1.25rem 1.5rem 1.5rem;
    }
    .name {
        align-self: flex-start;
        font: 400 1.5rem/1.3 var(--font-serif);
        color: var(--darkest);
        /* a gold underline that draws in under the name */
        background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 1px no-repeat;
        padding-bottom: 2px;
        transition: background-size 350ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .card:hover .name,
    .card:focus-visible .name { background-size: 100% 1px; }
    .area {
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--accent-ink);
    }
    .fact {
        color: var(--dark);
        line-height: 1.55;
        max-width: 38ch;
    }
    .bio {
        align-self: flex-start;
        margin-top: auto;
        padding-top: 0.75rem;
        font-weight: 500;
        color: var(--accent-ink);
        text-decoration: underline 1px transparent;
        text-underline-offset: 0.3em;
        transition: text-decoration-color 200ms ease;
    }
    .card:hover .bio,
    .card:focus-visible .bio { text-decoration-color: var(--accent); }
    @media (prefers-reduced-motion: reduce) {
        .card, .photo img, .name, .bio { transition: none; }
    }
</style>
