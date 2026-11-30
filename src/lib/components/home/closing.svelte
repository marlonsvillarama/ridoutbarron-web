<script>
    import { office } from "#lib/office.js";

    let {
        title = "Tell Us What's Going On",
        text = 'Clear advice, practical options, and people you can talk to. A member of our team will be in touch shortly.'
    } = $props();
</script>

<section id="closing" class="on-dark" aria-labelledby="closing-heading">
    <div class="container">
        <h2 id="closing-heading">{title}</h2>
        <p>{text}</p>
        <div class="actions">
            <a href="/contact" class="cta">Send us a message</a>
            <a href={office.phoneHref} class="phone">
                <i class="ph ph-phone" aria-hidden="true"></i>
                <span>{office.phoneShort}</span>
            </a>
        </div>
    </div>
</section>

<style>
    #closing {
        background-color: var(--darkest);
        /* charcoal at the top, ending in the footer's --darkest so the two meet without a seam */
        background-image: linear-gradient(to bottom, var(--charcoal) 0%, var(--charcoal) 30%, rgb(41 41 41) 65%, var(--darkest) 100%);
        color: var(--white);
        padding: var(--section-space) 0;   /* the same as the other sections (v2.css) */
    }
    #closing > .container {
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1.25rem;
    }
    #closing h2 {
        font: 500 clamp(2rem, 5vw, 3rem) var(--font-serif);
        line-height: 1.15;
        text-wrap: balance;
    }
    #closing p {
        color: var(--accent-lightest);
        max-width: 46ch;
        text-wrap: pretty;
    }
    #closing .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 1rem 1.75rem;
        margin-top: 0.75rem;
    }
    #closing .phone {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--accent-on-dark);
        font-weight: 600;
        text-decoration: none;
    }
    /* only the number underlines, never the icon */
    #closing .phone:hover > span {
        text-decoration: underline;
        text-underline-offset: 0.2em;
    }
</style>
