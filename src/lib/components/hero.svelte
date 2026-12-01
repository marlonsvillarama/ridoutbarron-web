<script>
    import { onMount } from "svelte";
    import { dev } from "$app/environment";
    import { office } from "#lib/office.js";

    let {
        // Headline lines; each renders on its own line.
        title = ['Prairie Roots.', 'Forward Thinking.'],
        // 'video' plays the skyline loop; 'image' shows a photograph ({ src, srcset, alt, position });
        // 'placeholder' holds the frame for a photograph still to come;
        // 'ground' is that same warm dark ground with the lattice, on purpose (no photograph planned).
        media = 'video',
        image = null,
        placeholder = '',
        callLabel = 'or call',
        blurb = "We aim to be a full-service firm to families and individuals, addressing all of life's legal needs as they arise - from wills, to corporate matters, to real estate and, if necessary, litigation.",
        cta = 'Send us a message',
        // where the main button goes: the contact page, or a form further down the same page
        ctaHref = '/contact',
        // about half a screen tall, for a page whose content should start on the first screen
        short = false,
        // false: no button and call link (the page itself is the action)
        actions = true
    } = $props();

    let video = $state();
    let playing = $state(false);

    const toggle = () => {
        if (!video) return;
        if (video.paused) video.play();
        else video.pause();
    };

    onMount(() => {
        // The poster shows by default. Only autoplay where it is cheap and welcome:
        // not for reduced motion, data saver, or small (usually cellular) screens.
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const small = window.matchMedia('(max-width: 40rem)').matches;
        const saveData = navigator.connection?.saveData === true;
        if (video && !reduce && !small && !saveData) {
            video?.play().catch(() => {});
        }
    });
</script>

<!-- A placeholder takes the photograph's layout, so the page reads as it will once the photo arrives. -->
<div class="hero on-dark" class:is-photo={(media === 'image' && image) || media === 'placeholder' || media === 'ground'} class:short>
    {#if media === 'image' && image}
    <img class="media photo" src={image.src} srcset={image.srcset} sizes="100vw" alt={image.alt}
        style:object-position={image.position ?? '50% 30%'} fetchpriority="high" decoding="async" />
    <!-- the theme's dark brown, multiplied over the black and white: warm sepia, faces untouched -->
    <div class="media tint" aria-hidden="true"></div>
    {:else if media === 'placeholder'}
    <!-- PHOTO NEEDED: {placeholder}. Replace this div with
         <img src="/images/…" alt="…" fetchpriority="high"> using the same class. -->
    <div class="media placeholder pattern" role="img" aria-label={placeholder}>
        {#if dev}<span class="ph-tag">Photo to come: {placeholder}</span>{/if}
    </div>
    {:else if media === 'ground'}
    <div class="media placeholder pattern" aria-hidden="true"></div>
    {:else}
    <video bind:this={video} loop muted autoplay preload="none" aria-hidden="true"
        poster="/videos/calgary-002-poster.webp">
        <!-- onplay={() => playing = true} onpause={() => playing = false}> -->
        <source src="/videos/calgary-002.mp4" type="video/mp4" />
    </video>
    {/if}
    <div class="overlay"></div>
    <div class="container">
        <div class="slogan">
            <h1>{#each title as line, i}{#if i > 0}<br/>{/if}{line}{/each}</h1>
            <p>{blurb}</p>
            {#if actions}
            <div class="cta">
                <div class="actions">
                    <a href={ctaHref} id="consult">{cta}</a>
                    <a href={office.phoneHref} class="call">
                        <!-- <i class="ph ph-phone" aria-hidden="true"></i> -->
                        {callLabel} {office.phoneShort}
                    </a>
                </div>
            </div>
            {/if}
        </div>
    </div>
</div>

<style>
    .hero {
        height: 100vh;
        min-height: 100vh;
        width: 100%;
        padding: 2rem 0;
        position: relative;
    }
    .hero > video,
    .hero > .media,
    .hero > .overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
    .hero > video {
        object-fit: cover;
        z-index: -1;
    }
    .hero > .media.photo {
        object-fit: cover;
        z-index: -1;
    }
    .hero > .media.tint {
        z-index: -1;
        background-color: var(--accent-darkest);
        mix-blend-mode: multiply;
        opacity: 0.3;
        pointer-events: none;
    }
    .hero > .media.placeholder {
        z-index: -1;
        /* a warm, quiet ground standing in for the photograph */
        background:
            radial-gradient(ellipse 80% 70% at 60% 35%, #6b5a4a 0%, transparent 70%),
            linear-gradient(160deg, #5a4b3e 0%, #3e3631 100%);
        /* the firm's line pattern, so the empty frame reads as intended; it leaves with the placeholder */
        isolation: isolate;
        --pattern-color: var(--accent-light);
        --pattern-opacity: 0.1;
        --pattern-fade: radial-gradient(ellipse 80% 75% at 50% 35%, #000 0%, transparent 100%);
    }
    .ph-tag {
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 2;
        font-size: 0.8125rem;
        color: var(--accent-lightest);
        border: 1px dashed var(--accent-light);
        border-radius: 0.25rem;
        padding: 0.25rem 0.5rem;
    }
    /* The hero enters once on load: the lines rise in turn. Reduced motion: it simply stands. */
    @media (prefers-reduced-motion: no-preference) {
        .hero > .container > .slogan > :global(*) {
            animation: hero-enter 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .hero > .container > .slogan > :global(:nth-child(2)) { animation-delay: 90ms; }
        .hero > .container > .slogan > :global(:nth-child(3)) { animation-delay: 180ms; }
    }
    @keyframes hero-enter {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: none; }
    }
    .hero > .overlay {
        background: linear-gradient(to bottom, rgb(20 18 16 / 0.7) 0%, rgb(20 18 16 / 0.42) 55%, rgb(20 18 16 / 0.5) 100%);
    }
    .hero > .container {
        display: flex;
        flex-direction: column;
        height: 100%;
        justify-content: space-between;
        margin: 0 auto;
        position: relative;
    }
    .hero > .container > .slogan {
        color: var(--white);
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: min(max(60%, 22rem), 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 2rem;
    }
    .hero > .container > .slogan > h1 {
        font-family: var(--font-serif);
        font-size: clamp(2.5rem, 5vw, 6rem);
        font-weight: 400;
        letter-spacing: -0.25px;
        line-height: clamp(3rem, 5vw, 6rem);
        text-wrap: balance;
        margin: 0;
    }
    .hero > .container > .slogan > p {
        display: none;
        font-weight: 300;
        max-width: 34rem;
        /* line-height: 1.75rem; */
        margin: 0 auto;
    }
    @media (min-height: 30rem) {
        .hero > .container > .slogan > p {
            display: block;
        }
    }
    .hero > .container > .slogan > .cta > .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 1rem 1.5rem;
    }
    .hero > .container > .slogan > .cta > .actions > a#consult {
        background-color: var(--accent-ink);
        font-weight: 600;
        /* border: 1px solid transparent; */
        border-radius: 3rem;
        color: var(--white);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 1rem 1.5rem;
        text-decoration: none;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    .hero > .container > .slogan > .cta > .actions > a#consult:hover {
        background-color: var(--accent-ink-hover);
        box-shadow: var(--shadow);
        transform: translateY(-1px);
    }
    .hero > .container > .slogan > .cta > .actions > a#consult:active {
        transform: translateY(1px);
    }
    .hero > .container > .slogan > .cta > .actions > a.call {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--white);
        font-weight: 500;
        text-decoration: underline;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.3em;
    }

    /*
     * Photograph hero. The people fill the middle of the frame, so the text sits low, centred, over
     * the dark trousers and railing; a fade at the top keeps the nav legible against the bright sky
     * and a deeper fade at the foot carries the headline and buttons.
     */
    .hero.is-photo {
        background-color: var(--charcoal);
        isolation: isolate;
    }
    .hero.is-photo > .overlay {
        background:
            linear-gradient(to bottom, rgb(20 18 16 / 0.55) 0%, rgb(20 18 16 / 0) 22%),
            /* ends in solid charcoal, the colour of "Our practice areas" below, so there is no seam */
            linear-gradient(to bottom,
                rgb(52 51 51 / 0) 36%,
                rgb(52 51 51 / 0.55) 58%,
                rgb(52 51 51 / 0.85) 80%,
                var(--charcoal) 100%);
    }
    .hero.is-photo > .container > .slogan {
        top: auto;
        bottom: clamp(2.5rem, 7svh, 5rem);
        transform: translateX(-50%);
        gap: 1.5rem;
    }
    .hero.is-photo > .container > .slogan > h1 {
        font-size: clamp(2.5rem, 4.5vw, 4.5rem);
        line-height: 1.08;
    }
    /* A phone: a full-height crop would cut two of the three people, so the photograph sits whole
       across the top and fades into the charcoal, with the words on the dark below it. */
    @media (max-width: 39.99rem) {
        .hero.is-photo > .media.photo,
        .hero.is-photo > .media.tint,
        .hero.is-photo > .media.placeholder,
        .hero.is-photo > .overlay {
            height: auto;
            aspect-ratio: 4 / 3;
        }
        .hero.is-photo > .overlay {
            background:
                linear-gradient(to bottom, rgb(20 18 16 / 0.6) 0%, rgb(20 18 16 / 0) 30%),
                linear-gradient(to bottom, rgb(52 51 51 / 0) 55%, var(--charcoal) 100%);
        }
        .hero.is-photo > .container > .slogan {
            bottom: clamp(1.5rem, 5svh, 3rem);
        }
    }

    /* Short: about half a screen, the words low on the ground. On a phone the ground fills it
       (no 4:3 photo crop), since there is no photograph to keep whole. */
    .hero.short {
        height: clamp(24rem, 58svh, 36rem);
        min-height: 0;
    }
    .hero.short > .container > .slogan > h1 {
        font-size: clamp(2.25rem, 4vw, 3.75rem);
    }
    .hero.short > .container > .slogan {
        gap: 1rem;
    }
    @media (max-width: 39.99rem) {
        .hero.short.is-photo > .media,
        .hero.short.is-photo > .overlay {
            height: 100%;
            aspect-ratio: auto;
        }
        .hero.short.is-photo > .overlay {
            background:
                linear-gradient(to bottom, rgb(20 18 16 / 0.55) 0%, rgb(20 18 16 / 0) 30%),
                linear-gradient(to bottom, rgb(52 51 51 / 0) 40%, var(--charcoal) 100%);
        }
    }
</style>
