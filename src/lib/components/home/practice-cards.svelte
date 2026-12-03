<script>
    import { practiceAreas } from "#lib/expertise.js";

    let {
        title = 'Our practice areas',
        blurb = 'Not sure which one fits? Tell us what’s going on and we’ll let you know whether we can help.'
    } = $props();

    const cards = practiceAreas;
</script>

<section id="practice" class="on-dark" aria-labelledby="practice-heading">
    <div class="container">
        <h2 id="practice-heading">{title}</h2>
        <p class="blurb">{blurb} <a href="/services">Or answer a few quick questions</a> and we’ll point you to the right person.</p>

        <ul class="cards">
            {#each cards as card}
                <li>
                    <a class="card" href="/expertise/{card.id}">
                        <h3>{card.label}</h3>
                        <p class="lede">{card.lede}</p>
                        <span class="go">See {card.label} <i class="ph ph-arrow-right" aria-hidden="true"></i></span>
                    </a>
                </li>
            {/each}
        </ul>

        <div class="all">
            <a href="/expertise" class="cta">See all practice areas</a>
        </div>
    </div>
</section>

<style>
    #practice {
        background-color: var(--charcoal);
        color: var(--white);
    }
    #practice > .container {
        margin: 0 auto;
    }
    h2 {
        color: var(--white);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }
    .blurb {
        color: var(--accent-lightest);
        margin-top: 0.75rem;
        max-width: 60ch;
        line-height: 1.6;
    }
    .blurb a {
        color: var(--accent-on-dark);
        font-weight: 500;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25em;
    }
    .blurb a:hover { color: var(--white); }
    .cards {
        list-style: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-auto-rows: 1fr;   /* every row as tall as the tallest card, so all four match */
        gap: 1.25rem;
        margin: clamp(2rem, 4vw, 3rem) 0;
    }
    @media (min-width: 40rem) {
        .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 72rem) {
        .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.5rem; }
    }
    .cards > li { display: flex; }
    .card {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.75rem 1.5rem 1.5rem;
        background-color: var(--darker);
        border: 1px solid rgb(255 255 255 / 0.1);
        border-radius: 0.5rem;
        color: inherit;
        text-decoration: none;
        transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease;
        /* every card at least this tall; the grid's 1fr rows keep a row's cards the same height */
        min-height: 17rem;
        position: relative;
        isolation: isolate;
        overflow: hidden;
    }
    .card > * {
        position: relative;
        z-index: 1;
    }
    /* The firm's lattice, as on the pages: the same tile, faded out from the bottom-right corner. */
    .card::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-color: var(--accent);
        opacity: 0.16;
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
        .card::after { display: none; }
    }
    .card:hover,
    .card:focus-visible {
        transform: translateY(-2px);
        border-color: var(--accent);
    }
    .card:hover::after,
    .card:focus-visible::after { opacity: 0.26; }
    h3 {
        font: 400 1.375rem/1.25 var(--font-serif);
        color: var(--white);
    }
    .lede {
        font-size: 0.9375rem;
        line-height: 1.55;
        color: var(--accent-lightest);
    }
    .go {
        /* pinned to the card's bottom edge, so the links line up across a row whatever the summary's length */
        margin-top: auto;
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--accent-on-dark);
    }
    .go i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .card:hover .go i,
    .card:focus-visible .go i { transform: translateX(4px); }
    .all {
        display: flex;
        justify-content: center;
    }
    @media (prefers-reduced-motion: reduce) {
        .card, .card::after, .go i { transition: none; }
        .card:hover, .card:focus-visible { transform: none; }
        .card:hover .go i, .card:focus-visible .go i { transform: none; }
    }
</style>
