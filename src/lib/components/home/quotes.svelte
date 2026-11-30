<script>
    // The firm's three client testimonials, shown together and unedited.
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
        }
    ];

    const initials = name => {
        const words = name.trim().split(/\s+/);
        return (words[0][0] + (words.length > 1 ? words.at(-1)[0] : '')).toUpperCase();
    };
</script>

<section id="quotes" class="screen" aria-labelledby="quotes-heading">
    <div class="container">
        <h2 id="quotes-heading">What clients say about working with us</h2>

        <div class="quotes">
            {#each quotes as quote}
                <figure>
                    <i class="ph-fill ph-quotes" aria-hidden="true"></i>
                    <blockquote><p>{quote.text}</p></blockquote>
                    <figcaption>
                        <span class="avatar" aria-hidden="true">{initials(quote.author)}</span>
                        <span class="who">
                            <span class="author">{quote.author}</span>
                            {#if quote.info}<span class="info">{quote.info}</span>{/if}
                        </span>
                    </figcaption>
                </figure>
            {/each}
        </div>
    </div>
</section>

<style>
    #quotes {
        background-color: var(--accent-lightest);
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
    .quotes {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1.25rem;
    }
    @media (min-width: 60rem) {
        .quotes {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1.5rem;
        }
    }
    /* One white card per client: a pale quote mark, the words, then who said them. */
    figure {
        display: grid;
        grid-template-rows: auto 1fr auto;
        gap: 1.25rem;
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
</style>
