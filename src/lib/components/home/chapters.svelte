<script>
    import { onMount } from "svelte";

    /*
     * The firm's history as the home page's one scroll moment.
     * Server-rendered at rest: one column, each period with its photograph beside (or above) its words.
     * Live (a screen 60rem wide and 600px tall or more, without reduced motion) the section is four
     * screens tall and its frame holds on screen: the headline and a vertical timeline on the left,
     * the photographs filling the right half edge to edge. As the page scrolls each photograph is
     * uncovered over the last from its foot, settling from a slight zoom (the wipe follows the
     * scrollbar and runs back on the way up), and the timeline highlights the period in hand.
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
            alt: 'Lillian Howard, Jacqueline Barron and Peter Ridout on the porch of the Ridout Barron office',
            w: 1920, h: 1281,
            pos: '50% 28%'   // keep the three faces in frame
        }
    ];
    const n = chapters.length;
    const ZOOM = 1.06;

    let section = $state();
    let list = $state();
    let pics = $state([]);
    let items = $state([]);
    let live = $state(false);
    let active = $state(0);
    let fill = $state(0);   // px: how far the gold line runs down the timeline, to the active dot

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const easeOut = u => 1 - Math.pow(1 - u, 3);

    // p 0-1 over the held screens: chapter i owns [i/n, (i+1)/n). Its photograph is uncovered over
    // the 45% of a share that straddles that boundary, then holds; the timeline moves half way through.
    function draw(p) {
        const seg = 1 / n;
        let k = 0;
        pics.forEach((pic, i) => {
            if (!pic) return;
            const u = i === 0 ? 1 : clamp((p - (i - 0.25) * seg) / (0.45 * seg));
            const e = easeOut(u);
            pic.style.setProperty('--c', `${((1 - e) * 100).toFixed(2)}%`);
            pic.style.setProperty('--z', (ZOOM - (ZOOM - 1) * e).toFixed(4));
            if (u >= 0.5) k = i;
        });
        active = k;
    }

    // the gold line ends at the active period's dot
    $effect(() => {
        const li = items[active];
        if (!live || !li || !list) { fill = 0; return; }
        fill = li.offsetTop + 13;
    });

    // a period's date and title, pressed: scroll to the point where its photograph has settled
    function goTo(i) {
        if (!section) return;
        const top = section.getBoundingClientRect().top + scrollY;
        const travel = section.offsetHeight - innerHeight;
        const p = i === 0 ? 0 : (i + 0.3) / n;
        scrollTo({ top: top + p * travel, behavior: 'smooth' });
    }

    onMount(() => {
        const mq = matchMedia('(min-width: 60rem) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
        let raf = 0, on = false;
        const tick = () => {
            raf = 0;
            if (!live || !section) return;
            const r = section.getBoundingClientRect();
            draw(clamp(-r.top / Math.max(1, r.height - innerHeight)));
        };
        const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
        const io = new IntersectionObserver(es => {
            on = es[es.length - 1].isIntersecting;
            if (on) req();
        }, { rootMargin: '25% 0px' });
        const onScroll = () => { if (on) req(); };
        const sync = () => {
            live = mq.matches;
            if (!live) pics.forEach(p => { p?.style.removeProperty('--c'); p?.style.removeProperty('--z'); });
            req();
        };
        sync();
        io.observe(section);
        mq.addEventListener('change', sync);
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', req);
        return () => {
            io.disconnect();
            mq.removeEventListener('change', sync);
            removeEventListener('scroll', onScroll);
            removeEventListener('resize', req);
            if (raf) cancelAnimationFrame(raf);
        };
    });
</script>

<section bind:this={section} id="history" class:live aria-labelledby="history-heading">
    <div class="frame">
        <div class="text">
            <h2 id="history-heading">Prairie Roots. Forward Thinking.</h2>
            <p class="lead">A family practice that has grown up with the city, from the Barron brothers to the firm you’d call today.</p>

            <ol class="timeline" bind:this={list} style:--fill="{fill}px">
                {#each chapters as ch, i}
                    <li bind:this={items[i]} class:on={live && i === active} aria-current={live && i === active ? 'step' : undefined}>
                        <figure class="pic">
                            <img src={ch.image} srcset={ch.srcset} sizes={ch.srcset ? '(min-width: 48rem) 45vw, 90vw' : undefined} alt={ch.alt} width={ch.w} height={ch.h} loading="lazy" style:--pos={ch.pos} />
                        </figure>
                        <div class="words">
                            <h3>
                                {#if live}
                                    <button type="button" onclick={() => goTo(i)}>
                                        <span class="date">{ch.date}</span>
                                        <span class="title">{ch.title}</span>
                                    </button>
                                {:else}
                                    <span class="date">{ch.date}</span>
                                    <span class="title">{ch.title}</span>
                                {/if}
                            </h3>
                            <div class="body"><p>{ch.text}</p></div>
                        </div>
                    </li>
                {/each}
            </ol>
        </div>

        <!-- Live only: the photographs, stacked, each one over the one before. -->
        <div class="stage" aria-hidden="true">
            {#each chapters as ch, i}
                <figure bind:this={pics[i]}>
                    <img src={ch.image} srcset={ch.srcset} sizes={ch.srcset ? '50vw' : undefined} alt="" width={ch.w} height={ch.h} loading="lazy" style:--pos={ch.pos} />
                </figure>
            {/each}
        </div>
    </div>
</section>

<style>
    #history {
        background-color: var(--off-white);
        padding: var(--section-space) 0;
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }
    .lead {
        margin-top: 1rem;
        max-width: 46ch;
        color: var(--dark);
        font-size: 1.125rem;
        line-height: 1.6;
    }

    /* ---- The timeline: a hairline down the left, a dot at each period. ---- */
    .timeline {
        --dot: 0.875rem;
        --rail: 2.25rem;
        position: relative;
        list-style: none;
        margin: clamp(2rem, 4vw, 3rem) 0 0;
        padding: 0;
        display: grid;
        gap: 2.5rem;
    }
    .timeline::before,
    .timeline::after {
        content: "";
        position: absolute;
        left: calc(var(--dot) / 2 - 0.5px);
        top: 0.8rem;
        width: 1px;
    }
    .timeline::before {
        bottom: 0;
        background-color: var(--accent-lighter);
    }
    li {
        position: relative;
        padding-left: var(--rail);
    }
    li::before {
        content: "";
        position: absolute;
        z-index: 1;
        left: 0;
        top: 0.4rem;
        width: var(--dot);
        height: var(--dot);
        box-sizing: border-box;
        border-radius: 50%;
        border: 1px solid var(--accent);
        background-color: var(--off-white);
        transition: background-color 300ms ease, box-shadow 300ms ease;
    }
    h3 {
        display: grid;
        gap: 0.25rem;
    }
    h3 button {
        all: unset;
        display: grid;
        gap: 0.25rem;
        cursor: pointer;
        border-radius: 0.25rem;
    }
    h3 button:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 4px;
    }
    .date {
        font: 400 1.125rem/1.2 var(--font-serif);
        color: var(--accent-ink);
        font-variant-numeric: lining-nums;
    }
    .title {
        font: 500 1.25rem/1.3 var(--font-default);
        letter-spacing: -0.01em;
        color: var(--darkest);
        text-wrap: balance;
    }
    .body p {
        margin-top: 0.5rem;
        max-width: 46ch;
        color: var(--dark);
        line-height: 1.6;
    }

    /* ---- At rest: one column, each period's photograph beside its words. ---- */
    .frame { width: min(120rem, 90%); margin: 0 auto; }
    .stage { display: none; }
    .pic {
        margin: 0 0 1.25rem;
        border-radius: 0.5rem;
        overflow: hidden;
        background-color: var(--accent-lightest);
    }
    .pic img {
        display: block;
        width: 100%;
        height: auto;   /* lets the crop below win over the height attribute */
        aspect-ratio: 16 / 10;
        object-fit: cover;
        object-position: var(--pos, 50% 50%);
    }
    @media (min-width: 48rem) {
        #history:not(.live) li {
            display: grid;
            grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
            gap: clamp(1.5rem, 4vw, 3rem);
            align-items: start;
        }
        #history:not(.live) .pic { margin: 0; grid-column: 2; grid-row: 1; }
        #history:not(.live) .words { grid-column: 1; grid-row: 1; }
    }

    /* ---- Live: four screens, the frame held on screen; text left, photographs right. ---- */
    #history.live {
        height: calc(4 * 100vh);
        height: calc(4 * 100svh);
        padding: 0;
    }
    .live .frame {
        position: sticky;
        top: 0;
        width: 100%;
        height: 100vh;
        height: 100svh;
        display: grid;
        grid-template-columns: 50% 50%;
        overflow: clip;
    }
    .live .text {
        /* the page's left edge (5% of the screen, or centred at 120rem): in half-width terms */
        /* top-aligned, so the headline stays put while the periods open and close below it */
        padding: calc(5.5rem + clamp(1.5rem, 9svh - 1rem, 5rem)) clamp(2rem, 5vw, 5rem) clamp(1.5rem, 5svh, 3rem) max(10%, calc(100% - 60rem));
        min-height: 0;
    }
    .live .pic { display: none; }
    .live .timeline { gap: clamp(1rem, 3svh, 1.75rem); margin-top: clamp(1.5rem, 5svh, 3rem); }
    /* the gold line, drawn down to the period in hand */
    .live .timeline::after {
        height: max(0px, calc(var(--fill) - 0.8rem));
        background-color: var(--accent);
        transition: height 500ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .live li .date,
    .live li .title { transition: color 300ms ease, opacity 300ms ease; }
    .live li:not(.on) .date { color: var(--text-muted); }
    .live li:not(.on) .title { color: var(--dark); opacity: 0.6; }
    .live li:not(.on) h3 button:hover .title { opacity: 1; }
    .live li.on::before {
        background-color: var(--accent);
        box-shadow: 0 0 0 4px var(--accent-bg-lightest);
    }
    /* only the period in hand opens its lines, so the column stays one screen tall */
    .live .body {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition: grid-template-rows 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease;
    }
    .live .body > p { overflow: hidden; min-height: 0; }
    .live li.on .body { grid-template-rows: 1fr; opacity: 1; }

    .live .stage {
        display: block;
        position: relative;
        min-height: 0;
        overflow: clip;
        background-color: var(--accent-lightest);
    }
    .stage figure {
        position: absolute;
        inset: 0;
        margin: 0;
        clip-path: inset(var(--c, 0%) 0 0 0);
        will-change: clip-path;
    }
    .stage img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: var(--pos, 50% 50%);
        transform: scale(var(--z, 1));
        transform-origin: 50% 100%;
        will-change: transform;
    }

    /* short screens: a smaller headline and lead, so the timeline keeps its room */
    @media (max-height: 760px) {
        .live h2 { font-size: clamp(1.75rem, 3vw, 2.5rem); }
        .live .lead { font-size: 1rem; margin-top: 0.75rem; }
        .live .title { font-size: 1.125rem; }
    }
</style>
