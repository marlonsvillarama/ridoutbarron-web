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
        <p class="blurb">{blurb}</p>

        <ul class="cards">
            {#each cards as card}
                <li>
                    <a class="card" href="/expertise/{card.id}">
                        <h3>{card.label}</h3>
                        <p class="lede">{card.lede}</p>
                        <ul class="scope">
                            {#each card.scope as item}<li>{item}</li>{/each}
                        </ul>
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
        max-width: 52ch;
    }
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
    }
    .card:hover,
    .card:focus-visible {
        transform: translateY(-2px);
        border-color: var(--accent);
    }
    h3 {
        font: 400 1.375rem/1.25 var(--font-serif);
        color: var(--white);
    }
    .lede {
        font-size: 0.9375rem;
        line-height: 1.55;
        color: var(--accent-lightest);
    }
    .scope {
        list-style: none;
        display: grid;
        gap: 0.375rem;
        margin: 0.25rem 0 1rem;
        padding-top: 0.875rem;
        border-top: 1px solid rgb(255 255 255 / 0.1);
        font-size: 0.9375rem;
        color: var(--white);
    }
    .scope li::before {
        content: "";
        display: inline-block;
        width: 0.3125rem;
        height: 0.3125rem;
        margin: 0 0.625rem 0.1875rem 0;
        border-radius: 50%;
        background-color: var(--accent);
    }
    .go {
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
        .card, .go i { transition: none; }
        .card:hover, .card:focus-visible { transform: none; }
        .card:hover .go i, .card:focus-visible .go i { transform: none; }
    }
</style>
