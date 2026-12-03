<script>
    import { accordion } from "#lib/accordion.js";

    // Answers drawn from the firm's guides: "Understanding Legal Fees and Disbursements"
    // and "What to Expect When You Contact Us". Needs the firm's approval.
    /** An optional line under the heading, e.g. a way into the guide on the contact page. */
    /** `start`: open with "What happens when I get in touch?" (the home page; the contact page lists the steps beside its form). */
    let { more = null, start = false } = $props();

    const first = {
        q: 'What happens when I get in touch?',
        a: 'We start with the basics: who you are, what’s happening and who else is involved, so we can run a conflict check. Then you send what you have, such as contracts, court papers, a Will or letters: anything that helps the lawyer understand the file. Finally, you meet the lawyer who handles your kind of matter for a first consultation by Microsoft Teams, at no charge if you decide not to go further.'
    };

    const faq = [
        {
            q: 'How are your fees charged?',
            a: 'Depending on the file, fees are based on the time spent, a fixed fee, or another arrangement we agree with you at the start. You may be asked for a retainer, which is held in trust and applied to your account as work is billed.',
            link: { href: '/guide/from-the-firm/understanding-legal-fees-and-disbursements', label: 'Read our guide to legal fees' }
        },
        {
            q: 'Is the first meeting free?',
            // Two wordings for the firm to choose between; the second is kept here for their review:
            // 'Your first meeting is an opportunity to explore your matter with a lawyer at no obligation. It is free if you decide not to proceed; should you retain our services, the consultation is billed with the rest of your file. We’ll explain fees and any retainer before you commit.'
            a: 'There’s no charge for your first meeting if you decide not to go further. If you choose to retain us, the time for that meeting becomes part of your file and is included in your first account. Either way, we’ll explain how fees and any retainer work before you’re asked to commit.'
        },
        {
            q: 'I’m not sure I need a lawyer. Should I still get in touch?',
            a: 'Yes. Tell us what’s going on and we’ll let you know whether we can help and what the next step should be.'
        },
        {
            q: 'Do I need my paperwork in order first?',
            a: 'No. You don’t need the legal terms or everything organised. Start with what happened, and we can take it from there.'
        }
    ];
    const items = $derived(start ? [first, ...faq] : faq);
</script>

<section id="faq" class="screen" aria-labelledby="faq-heading">
    <div class="container">
        <div class="head">
            <h2 id="faq-heading">Questions on how to start</h2>
            {#if more?.button}
                <!-- the sentence, then its action as the site's button (home) -->
                <p class="more">{more.text}</p>
                <a class="cta" href={more.href}>{more.label}</a>
            {:else if more}
                <p class="more">{more.text} <a href={more.href}>{more.label}</a></p>
            {/if}
        </div>

        <div class="list">
            {#each items as item, i}
                <details name="faq" open={i === 0} use:accordion>
                    <summary>
                        <span>{item.q}</span>
                        <i class="ph ph-plus" aria-hidden="true"></i>
                    </summary>
                    <div class="answer">
                        <p>{item.a}</p>
                        {#if item.link}<a href={item.link.href}>{item.link.label}</a>{/if}
                    </div>
                </details>
            {/each}
        </div>
    </div>
</section>

<style>
    #faq {
        background-color: var(--off-white);
    }
    #faq > .container {
        margin: 0 auto;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2rem;
    }
    @media (min-width: 60rem) {
        #faq > .container {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: clamp(3rem, 6vw, 6rem);
            align-items: start;
        }
    }
    h2 {
        color: var(--charcoal);
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }
    .more {
        margin-top: 1rem;
        color: var(--dark);
        line-height: 1.6;
    }
    .more a {
        color: var(--accent-ink);
        font-weight: 500;
        text-underline-offset: 0.25em;
    }
    /* the shared pill (static/styles/v2.css) only needs its distance from the sentence */
    .head > .cta { margin-top: 1.5rem; }
    /* one column (before the side-by-side layout): the button centred on its own line */
    @media (max-width: 59.99rem) {
        .head > .cta {
            display: block;
            margin-inline: auto;
        }
    }
    .list {
        border-top: 1px solid var(--accent-lighter);
    }
    details {
        border-bottom: 1px solid var(--accent-lighter);
    }
    summary {
        list-style: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        min-height: 3rem;
        padding: 1.25rem 0;
        font-size: 1.125rem;
        font-weight: 500;
        color: var(--darkest);
    }
    summary::-webkit-details-marker { display: none; }
    summary:hover span { color: var(--accent-ink); }
    summary i {
        flex: none;
        color: var(--accent-ink);
        font-size: 1.25rem;
        transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    details[open] summary i { transform: rotate(45deg); }
    details.is-closing summary i { transform: none; }
    .answer {
        padding: 0 0 1.5rem;
        display: grid;
        gap: 0.75rem;
        max-width: 60ch;
    }
    .answer p {
        color: var(--dark);
        line-height: 1.65;
    }
    .answer a {
        color: var(--accent-ink);
        font-weight: 500;
        width: max-content;
        text-underline-offset: 0.25em;
    }
    @media (prefers-reduced-motion: reduce) {
        summary i { transition: none; }
    }
</style>
