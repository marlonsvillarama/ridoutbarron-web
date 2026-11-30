<script>
    import { onMount } from "svelte";

    /*
     * The firm's history as the page's one scroll moment (tasteskill photo-chapters, kit copied to
     * static/assets/moments). Server-rendered at rest: the chapters stand side by side, each photograph
     * over its words. On a screen 600px or taller, without reduced motion, the kit pins the section and
     * uncovers each photograph over the last as the page scrolls.
     * Must render as a direct child of <main>: the kit's live rules are written as `main > [data-moment]`.
     */
    const chapters = [
        {
            date: '1913',
            title: 'Barron and Barron opens',
            text: 'Brothers Jacob and Abraham Barron start the practice. They go on to build the Barron Building and run several of Calgary’s theatres.',
            image: '/images/barron_bldg.webp',
            alt: 'The Barron Building in downtown Calgary',
            w: 975, h: 1200
        },
        {
            date: '1938',
            title: 'Robert Barron graduates from law school',
            text: 'His 64-year career includes overturning the Supreme Court of Canada as one of the last lawyers to appear before the Privy Council.',
            image: '/images/calgary-1943.jpg',
            alt: 'Downtown Calgary in the 1940s',
            w: 768, h: 674
        },
        {
            date: '1996',
            title: 'Jacqueline Barron and Peter Ridout join',
            text: 'Robert practised with all three of his daughters. With Jacqueline and Peter, the firm becomes Ridout Barron.',
            image: '/images/history/calgary-1990.webp',
            alt: 'The Calgary skyline around 1990',
            w: 640, h: 353
        },
        {
            date: 'Today',
            title: 'Three lawyers and three staff',
            text: 'On 13th Avenue SW in the Beltline, working directly with families and businesses across Calgary.',
            image: '/images/team/lawyers_004-1920.webp',
            srcset: '/images/team/lawyers_004-960.webp 960w, /images/team/lawyers_004-1920.webp 1920w',
            alt: 'Lilian Howard, Jacqueline Barron and Peter Ridout on the porch of the Ridout Barron office',
            w: 1920, h: 1281,
            // keep the three faces in frame, clear of the dark wash along the bottom
            pos: '50% 28%',
            posPhone: '57% 50%'   // a phone's upright crop: Jacqueline and Peter
        }
    ];

    let section = $state();

    onMount(() => {
        let cancelled = false;
        // Mount this one section ourselves; the loader's own document-wide auto-mount would not
        // re-run after client-side navigation back to this page.
        window.__momentsManual = true;
        // A runtime URL (a plain file in static/), kept out of the bundler's reach.
        const loader = new URL('/assets/moments/moments.js', location.origin).href;
        import(/* @vite-ignore */ loader)
            .then(m => { if (!cancelled && section) m.mount(section); })
            .catch(() => {});
        return () => {
            cancelled = true;
            try { section?.__moment?.destroy?.(); } catch { /* already gone */ }
        };
    });
</script>

<section bind:this={section} id="history" class="section" data-moment="photo-chapters" aria-labelledby="history-heading">
    <div class="container mo-ph">
        <div class="mo-ph__head">
            <h2 id="history-heading">Prairie Roots. Forward Thinking.</h2>
            <p>A family practice that has grown up with the city, from the Barron brothers to the firm you’d call today.</p>
        </div>
        <ol class="mo-ph__list">
            {#each chapters as ch}
                <li class="mo-ph__ch">
                    <figure class="mo-ph__pic"><img src={ch.image} srcset={ch.srcset} sizes={ch.srcset ? '100vw' : undefined} alt={ch.alt} width={ch.w} height={ch.h} loading="lazy" style:--pos={ch.pos} style:--pos-phone={ch.posPhone} /></figure>
                    <p class="date">{ch.date}</p>
                    <h3>{ch.title}</h3>
                    <p>{ch.text}</p>
                </li>
            {/each}
        </ol>
    </div>
</section>

<style>
    /* The kit's tokens, mapped onto the site's. Class selectors only, so the kit's live rules
       (which zero this padding while the section is pinned) still win. */
    .section {
        --s-2: 0.5rem; --s-3: 0.75rem; --s-4: 1rem; --s-5: 1.5rem; --s-6: 2rem; --s-7: 3rem;
        --r-md: 0.5rem; --r-lg: 0.75rem;
        --t-small: 0.875rem; --t-lead: 1.25rem; --t-h3: 1.75rem;
        --font-text: var(--font-default);
        --font-display: var(--font-serif);
        --display-weight: 400;
        --display-tracking: -0.01em;
        --ink: var(--charcoal);
        --muted: var(--text-muted);
        --bg: var(--white);
        --surface: var(--accent-lightest);
        --nav: 5.5rem;
        background-color: var(--off-white);
        padding: clamp(4rem, 8vw, 7rem) 0;
    }
    .mo-ph {
        margin: 0 auto;
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }
    .mo-ph__head p {
        color: var(--dark);
        font-size: 1.125rem;
        line-height: 1.6;
    }
    .date {
        font: 400 1.125rem/1 var(--font-serif);
        color: var(--accent-ink);
        font-variant-numeric: lining-nums;
    }
    .mo-ph__ch p:not(.date) {
        color: var(--dark);
        line-height: 1.6;
    }
    /* The date on each chapter already says where we are; the kit's "01 / 04" counter would repeat it. */
    .section :global(.mo-ph__count) {
        display: none;
    }
    /*
     * Live layouts. The kit's live rules are attribute-and-class selectors; these start from the
     * section's id so they win without touching the kit's files.
     */

    /* The photographs fill the pinned screen edge to edge under a dark wash; headline bottom-left
       and the chapter's copy bottom-right, in white, on the page's edges, lifted off the bottom. */
    :global(#history.is-live > .mo-ph) {
        --lift: clamp(4rem, 12svh, 8rem);
        padding-bottom: calc(var(--lift) + var(--bar, 0px));
        width: 100%;
        max-width: none;
        padding-inline: max(5%, calc((100% - 120rem) / 2));
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
        column-gap: clamp(2rem, 6vw, 6rem);
    }
    :global(#history.is-live .mo-ph__stage) {
        position: absolute;
        inset: 0;
        grid-row: auto;
        grid-column: auto;
        border-radius: 0;
    }
    :global(#history.is-live .mo-ph__stage::after) {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        background: linear-gradient(to top, rgb(20 18 16 / 0.85) 0%, rgb(20 18 16 / 0.62) 35%, rgb(20 18 16 / 0.15) 75%);
    }
    :global(#history.is-live .mo-ph__head) {
        position: relative;
        z-index: 3;
        grid-row: 1;
        grid-column: 1;
        align-self: end;
    }
    :global(#history.is-live .mo-ph__head h2) { color: var(--white); }
    :global(#history.is-live .mo-ph__head p) { color: var(--accent-lightest); }
    :global(#history.is-live .mo-ph__panel) {
        z-index: 2;
        left: auto;
        right: max(5%, calc((100% - 120rem) / 2));
        bottom: calc(var(--lift) + var(--bar, 0px));
        width: min(30rem, calc(45% - 2rem));
        padding: 0;
        background: none;
        border-radius: 0;
        color: var(--white);
    }
    :global(#history.is-live .mo-ph__ch h3) { color: var(--white); }
    :global(#history.is-live .mo-ph__ch p) { color: var(--accent-lightest); }
    :global(#history.is-live .mo-ph__ch .date) { color: var(--accent-on-dark); }
    @media (max-width: 639px) {
        /* a phone: headline at the top of the photograph, copy across its foot */
        :global(#history.is-live > .mo-ph) { grid-template-columns: minmax(0, 1fr); }
        :global(#history.is-live .mo-ph__head) { align-self: start; }
        :global(#history.is-live .mo-ph__stage::after) {
            background: linear-gradient(to bottom, rgb(20 18 16 / 0.82) 0%, rgb(20 18 16 / 0.25) 40%, rgb(20 18 16 / 0.2) 55%, rgb(20 18 16 / 0.85) 100%);
        }
        :global(#history.is-live .mo-ph__panel) { left: 5%; right: 5%; width: auto; bottom: clamp(3rem, 8svh, 5rem); }
    }

    /* The archival scans are small; keep them from looking enlarged beyond their grain. */
    .mo-ph__pic img {
        background-color: var(--accent-lightest);
        object-position: var(--pos, 50% 50%);
    }
    @media (max-width: 639px) {
        .mo-ph__pic img { object-position: var(--pos-phone, var(--pos, 50% 50%)); }
    }
</style>
