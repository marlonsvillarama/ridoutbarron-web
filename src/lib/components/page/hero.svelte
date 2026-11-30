<script>
    // import { MediaQuery } from "svelte/reactivity";

    let {
        background = '',
        texts = [],
        full = true,
        /** 'compact' for task and reading pages where content should start above the fold. */
        size = undefined,
        title = 'Title',
        description = ''
    } = $props();

    // const small = new MediaQuery('min-width: 40rem');
    // const medium = new MediaQuery('min-width: 60rem');
    // const large = new MediaQuery('min-width: 80rem');
    // const xl = new MediaQuery('min-width: 100rem');

</script>

<div class={[ "hero", size === 'compact' ? 'compact' : (full ? 'full' : '') ]}>
    <img src={background} alt="" class:full={full} />
    <div class={[ "overlay", full ? 'full' : '' ]}></div>

    <div class="container">
        <div class="slogan">
            <h1>{title}</h1>
            {#if description}<p>{description}</p>{/if}
            <!-- {#each texts as text}
                <p>{text}</p>
            {/each} -->
        </div>
        <!-- <button type="button" class="cta" onclick={onreadmore}>Read More <i class="ph ph-arrow-down"></i></button> -->
    </div>
</div>

<style>
    .hero {
        /* height: 25rem; */
        /* border: 1px solid red; */
        background-color: var(--darkest); /* shows while the photo loads */
        /* background-color: var(--off-white); */
        /* background */
        /* border-bottom: 1px solid var(--accent-lightest); */
        padding: 0 0 clamp(0rem, 3vw, 4rem);
        margin-bottom: var(--section-space);   /* the site's one vertical rhythm (static/styles/v2.css) */
        position: relative;
        height: 50vh;
        /* height: 100vh; */
    }
    .hero > img {
        /* display: none; */
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        /* height: 30rem; */
        object-fit: cover;
    }
    .hero > img.full {
        height: 100%;
    }
    .hero > .overlay {
        /* display: none; */
        /* Darken where the text sits (bottom-left) so white type holds on bright photos. */
        background:
            linear-gradient(to bottom, rgb(20 18 16 / 0.6) 0%, rgb(20 18 16 / 0) 9rem),
            linear-gradient(to top, rgb(20 18 16 / 0.78) 0%, rgb(20 18 16 / 0.45) 35%, rgb(20 18 16 / 0.12) 70%, rgb(20 18 16 / 0.3) 100%),
            linear-gradient(to right, rgb(20 18 16 / 0.35) 0%, transparent 60%);
        /* background: radial-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.2) 120%); */
        /* background-color: var(--white); */
        position: absolute;
        inset: 0;
    }
    .hero.compact {
        height: auto;
        min-height: clamp(15rem, 34vh, 21rem);
        margin-bottom: var(--section-space);
        padding-bottom: 0;
    }
    .hero.compact > .container {
        min-height: inherit;
        padding-bottom: 1.75rem;
    }
    @media (min-width: 60rem) {
        .hero.full {
            /* height: 30rem; */
            height: 65vh;
            border: 0;
            /* background-size: cover;
            background-position: center;
            background-repeat: no-repeat; */
        }
        /* .hero > img {
            display: block;
        } */
        .hero > .overlay {
            /* background: */
                /* url(/images/svg/1_edited.svg) top left / 140px 117.6px repeat, */
                /* radial-gradient(circle at 20% 25%, var(--off-white) 0%, transparent 150%); */
                /* linear-gradient(150deg, transparent -200%, var(--white) 30%, transparent 80%, transparent 200%); */
            /* background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 80%); */
            display: block;
        }
        /* .hero > .container > .slogan {
            width: 60%;
            border: 1px solid red;
        } */
    }
    .hero > .container {
        height: 100%;
        margin: 0 auto;
        padding: 6rem 0 1rem;
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: end;
        /* border: 1px solid red; */
    }
    .hero > .container > .slogan {
        width: 100%;
        /* border: 1px solid red; */
    }
    /* @media (min-width: 60rem) { */
        /* .hero > .container { */
            /* padding-top: 10rem; */
            /* border: 1px solid red; */
        /* } */
        /* .hero > .container > .slogan {
            padding-top: 1rem; */
            /* width: 50%; */
        /* } */
    /* } */
    @media (min-width: 60rem) {
        .hero > .container > .slogan {
            /* padding-top: 5rem; */
            width: 60%;
            /* border: 1px solid red; */
            border-left: 3px solid var(--accent);
            padding-left: 0.75rem;
        }
    }
    .hero > .container > .slogan > h1 {
        color: var(--white);
        font: 600 clamp(2.25rem, 5vw, 4rem) var(--font-serif);
        letter-spacing: -0.02em;
        line-height: 1.1;
        text-wrap: balance;
        margin-bottom: 0.75rem;
    }
    .hero.compact > .container > .slogan > h1 {
        font-size: clamp(1.875rem, 3.5vw, 3.25rem);
        line-height: 1.15;
    }
    .hero > .container > .slogan > p {
        color: var(--white);
        font: 400 clamp(1.0625rem, 1.6vw, 1.375rem) var(--font-default);
        line-height: 1.5;
        max-width: 48ch;
        text-wrap: pretty;
    }
    .hero > .container > .slogan > p:not(:last-child) {
        margin-bottom: 1rem;
    }

    /* .hero > .container > .cta {
        background-color: var(--accent-dark);
        border: 0;
        border-radius: 3rem;
        color: var(--white);
        cursor: pointer;
        font-size: 1rem;
        outline: 0;
        padding: 1rem 2rem;
        transition: background-color 150ms ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    } */
    /* .hero > .container > .cta:hover {
        background-color: var(--accent);
    } */
</style>
