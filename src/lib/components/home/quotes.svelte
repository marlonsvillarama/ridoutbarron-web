<script>
    import { onMount, tick } from "svelte";

    // The firm's three client testimonials, unedited, then placeholders for reviews still to come.
    // PLACEHOLDERS: replace each with a real client's words (and their permission) before launch.
    const placeholder = {
        placeholder: true,
        author: 'Client name',
        info: 'Placeholder',
        text: 'Client review to come. Replace this card with a real client’s words before launch.'
    };
    const quotes = [
        {
            author: 'Avigail Eisenberg',
            info: '',
            text: 'I am so grateful for Jacqui\'s hard work on my mother\'s estate. It was wonderful working with her. She has a balanced and effective way of handling difficult moments, which is the perfect attribute in one\'s lawyer. I expect she has many devoted clients.'
        },
        {
            author: 'Gregory Davis',
            info: 'Client for 15 years',
            text: 'I have been enlisting the services of Ridout Barron off and on for the last 15 years. They are wonderful people and operate a competent, professional, knowledgeable, and personable firm. Additionally, they are available, easy to contact, and a friendly human voice greets you when you call.'
        },
        {
            author: 'Ilana Krygier Lapides',
            info: '',
            text: 'When my mother passed away, I had the good fortune to be guided by Ridout Barron to assist with the settling of her estate. Without exception, the service and care I received was excellent... I highly recommend Ridout Barron to anyone seeking legal assistance - you will be glad you did.'
        },
        ...Array.from({ length: 6 }, () => ({ ...placeholder }))
    ];
    const n = quotes.length;

    const initials = name => {
        const words = name.trim().split(/\s+/);
        return (words[0][0] + (words.length > 1 ? words.at(-1)[0] : '')).toUpperCase();
    };

    /*
     * A looping carousel: the track holds three copies of the reviews and starts on the middle one.
     * Each step slides one card; once a slide lands outside the middle copy, the track jumps back
     * by one copy without a transition (the same card, so nothing visibly moves).
     */
    const track = [0, 1, 2].flatMap(copy => quotes.map((q, i) => ({ ...q, i, copy })));
    let pos = $state(n);           // index into track; the card in the centre
    let instant = $state(true);    // no transition (first paint, the loop's jump, reduced motion)
    let reduced = $state(false);
    let viewport = $state();
    let cards = $state([]);
    let x = $state(0);

    const current = $derived(((pos % n) + n) % n);

    function measure() {
        const card = cards[pos];
        if (!card || !viewport) return;
        x = viewport.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
    }
    $effect(() => { pos; measure(); });

    // back into the middle copy, instantly
    async function settle() {
        if (pos >= n && pos < 2 * n) return;
        instant = true;
        pos = current + n;
        await tick();
        viewport?.offsetWidth;   // commit the jump before the next transition starts
        instant = reduced;
    }

    async function go(d) {
        await settle();
        pos += d;
        if (reduced) settle();
    }

    function onKey(e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    }

    // swipe
    let startX = null;
    const down = e => { startX = e.clientX; };
    const up = e => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    };

    onMount(() => {
        const rq = matchMedia('(prefers-reduced-motion: reduce)');
        const syncMotion = () => { reduced = rq.matches; instant = reduced; };
        rq.addEventListener('change', syncMotion);
        const ro = new ResizeObserver(measure);
        ro.observe(viewport);
        measure();
        requestAnimationFrame(() => { syncMotion(); });
        return () => { ro.disconnect(); rq.removeEventListener('change', syncMotion); };
    });
</script>

<section id="quotes" class="screen" aria-labelledby="quotes-heading">
    <div class="container">
        <h2 id="quotes-heading">What clients say about working with us</h2>
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div class="carousel" role="region" aria-roledescription="carousel" aria-label="Client reviews" onkeydown={onKey}>
        <div class="viewport" bind:this={viewport} onpointerdown={down} onpointerup={up} onpointercancel={() => (startX = null)} role="presentation">
            <ul class="track" class:instant style:transform="translate3d({x}px, 0, 0)" ontransitionend={(e) => e.target === e.currentTarget && settle()}>
                {#each track as quote, t}
                    <li
                        bind:this={cards[t]}
                        class:on={t === pos}
                        class:placeholder={quote.placeholder}
                        aria-hidden={quote.copy !== 1 ? 'true' : undefined}
                        inert={quote.copy !== 1}
                        aria-roledescription="slide"
                        aria-label="{quote.i + 1} of {n}"
                    >
                        <figure>
                            <i class="ph-fill ph-quotes" aria-hidden="true"></i>
                            <blockquote><p>{quote.text}</p></blockquote>
                            <figcaption>
                                <span class="avatar" aria-hidden="true">
                                    {#if quote.placeholder}<i class="ph ph-user"></i>{:else}{initials(quote.author)}{/if}
                                </span>
                                <span class="who">
                                    <span class="author">{quote.author}</span>
                                    {#if quote.info}<span class="info">{quote.info}</span>{/if}
                                </span>
                            </figcaption>
                        </figure>
                    </li>
                {/each}
            </ul>
        </div>

        <div class="controls">
            <button type="button" class="arrow prev" aria-label="Previous review" onclick={() => go(-1)}>
                <i class="ph ph-arrow-left" aria-hidden="true"></i>
            </button>
            <button type="button" class="arrow next" aria-label="Next review" onclick={() => go(1)}>
                <i class="ph ph-arrow-right" aria-hidden="true"></i>
            </button>
        </div>
        <p class="visually-hidden" aria-live="polite">Review {current + 1} of {n}</p>
    </div>
</section>

<style>
    #quotes {
        background-color: var(--accent-lightest);
        overflow: hidden;
        /* one column the width of the screen: the long track must not size the section's grid */
        grid-template-columns: minmax(0, 1fr);
    }
    #quotes > .container {
        margin: 0 auto;
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        max-width: 22ch;
        text-wrap: balance;
        margin-bottom: clamp(2.5rem, 5vw, 4rem);
    }

    /* ---- The carousel: the centre review whole, its neighbours fading out at the sides. ---- */
    .carousel {
        position: relative;
        width: min(120rem, 90%);
        margin: 0 auto;
    }
    .viewport {
        overflow: hidden;
        touch-action: pan-y;
        padding: 1rem 0 2rem;   /* room for the cards' shadow */
        -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%);
        mask-image: linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%);
    }
    .track {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        align-items: stretch;
        gap: 1.5rem;
        transition: transform 550ms cubic-bezier(0.16, 1, 0.3, 1);
        will-change: transform;
    }
    .track.instant { transition: none; }
    .track > li {
        flex: 0 0 min(34rem, 80%);
        display: flex;
        opacity: 0.55;
        transition: opacity 400ms ease;
    }
    .track > li.on { opacity: 1; }
    .track.instant > li { transition: none; }

    /* One white card per client: a pale quote mark, the words, then who said them. */
    figure {
        flex: 1;
        display: grid;
        grid-template-rows: auto 1fr auto;
        gap: 1.25rem;
        margin: 0;
        padding: clamp(1.75rem, 2.5vw, 2.25rem);
        background-color: var(--white);
        border-radius: 1rem;
        box-shadow: 0 1px 2px rgb(27 27 27 / 0.04), 0 8px 24px rgb(118 74 50 / 0.06);
    }
    .ph-quotes {
        color: var(--accent-lighter);
        font-size: 3rem;
        line-height: 1;
    }
    blockquote p {
        font-family: var(--font-default);
        color: var(--dark);
    }
    figcaption {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-top: 0.75rem;
    }
    .avatar {
        flex: none;
        display: grid;
        place-items: center;
        width: 3.25rem;
        height: 3.25rem;
        border-radius: 50%;
        background-color: var(--accent-lightest);
        color: var(--accent-ink-hover);
        font: 500 1rem/1 var(--font-serif);
        letter-spacing: 0.02em;
    }
    .avatar .ph { font-size: 1.375rem; }
    .who {
        display: grid;
        gap: 0.125rem;
    }
    .author {
        font-size: 1.0625rem;
        font-weight: 500;
        color: var(--darkest);
    }
    .info {
        font-size: 0.9375rem;
        color: var(--text-muted);
    }

    /* a review still to come: a dashed outline, so it can't pass for a real one */
    .placeholder figure {
        background-color: rgb(255 255 255 / 0.55);
        border: 1px dashed var(--accent-light);
        box-shadow: none;
    }
    .placeholder blockquote p,
    .placeholder .author { color: var(--text-muted); }

    /* ---- Arrows: over the fades at either side, centred on the cards. ---- */
    .controls { display: contents; }
    .arrow {
        position: absolute;
        top: calc(50% - 0.5rem);
        translate: 0 -50%;
        z-index: 1;
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        border: 1px solid var(--accent-lighter);
        background-color: var(--white);
        color: var(--accent-ink);
        font-size: 1.25rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgb(118 74 50 / 0.1);
        transition: background-color 150ms ease, border-color 150ms ease, transform 150ms ease;
    }
    .arrow.prev { left: 0; }
    .arrow.next { right: 0; }
    .arrow:hover {
        border-color: var(--accent);
        transform: translateY(-1px);
    }
    .arrow:active { transform: translateY(1px); }
    .arrow:focus-visible {
        outline: 2px solid var(--accent-ink);
        outline-offset: 3px;
    }

    /* a phone: one card nearly full width, the arrows beneath it */
    @media (max-width: 39.99rem) {
        .track > li { flex-basis: 86%; }
        .track { gap: 1rem; }
        .viewport {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
            mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .controls {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-top: 0.5rem;
        }
        .arrow { position: static; translate: none; }
    }

    .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }

    @media (prefers-reduced-motion: reduce) {
        .track, .track > li, .arrow { transition: none; }
        .arrow:hover, .arrow:active { transform: none; }
    }
</style>
