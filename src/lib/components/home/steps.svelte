<script>
    // What happens after someone gets in touch. Drawn from the firm's own guides,
    // "What to Expect When You Contact Us" and "What to Expect in Your Initial Consultation".
    const steps = [
        {
            title: 'We take the basics',
            text: 'Who you are, what’s happening and who else is involved, so we can run a conflict check.'
        },
        {
            title: 'You send what you have',
            text: 'Contracts, court papers, a Will, letters: anything that helps the lawyer understand the file.'
        },
        {
            title: 'You meet your lawyer',
            text: 'A free first consultation with the lawyer who handles your kind of matter, arranged by Microsoft Teams.'
        }
    ];
</script>

<section id="steps" class="screen pattern" aria-labelledby="steps-heading">
    <div class="container">
        <h2 id="steps-heading">What happens when you get in touch</h2>

        <ol class="steps">
            {#each steps as step, i}
                <li>
                    <span class="num" aria-hidden="true">{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                </li>
            {/each}
        </ol>

        <div class="finder">
            <p>Not sure who you need? Answer a few questions and we’ll point you to the right person.</p>
            <a class="cta" href="/services">Find the right lawyer</a>
        </div>
    </div>
</section>

<style>
    #steps {
        background-color: var(--white);
        position: relative;
        isolation: isolate;
    }
    /* The firm's line pattern is the shared .pattern layer (static/styles/v2.css); a white wash
       over it keeps the middle clear and lets it show toward the edges. */
    #steps::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background: radial-gradient(ellipse 70% 80% at 35% 45%, var(--white) 30%, rgb(255 255 255 / 0) 80%);
    }
    #steps > .container {
        margin: 0 auto;
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        max-width: 22ch;
        text-wrap: balance;
    }
    .steps {
        list-style: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
        margin: clamp(2.5rem, 5vw, 4rem) 0;
        counter-reset: none;
    }
    @media (min-width: 52rem) {
        .steps {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(2rem, 4vw, 4rem);
        }
    }
    .steps > li {
        border-top: 1px solid var(--accent-lighter);
        padding-top: 1.5rem;
        display: grid;
        gap: 0.75rem;
        align-content: start;
    }
    .num {
        font: 400 2.5rem/1 var(--font-serif);
        color: var(--accent-ink);
        font-variant-numeric: lining-nums;
    }
    h3 {
        font-size: 1.25rem;
        font-weight: 500;
        color: var(--darkest);
    }
    .steps p {
        color: var(--dark);
        line-height: 1.6;
        max-width: 34ch;
    }
    .finder {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem 2rem;
        padding: 1.75rem 2rem;
        background-color: var(--accent-very-light);
        border-radius: 0.5rem;
    }
    .finder p {
        flex: 1 1 22rem;
        color: var(--charcoal);
        font-size: 1.125rem;
    }
    @media (max-width: 39.99rem) {
        .finder { padding: 1.5rem; }
        .finder :global(a.cta) { width: 100%; text-align: center; }
    }
</style>
