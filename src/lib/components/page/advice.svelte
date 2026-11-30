<div class="advice">
    <h2>Need more help?</h2>
    <p>
        Tell us what's going on, and a member of our team will be in touch shortly to talk through your options.
    </p>
    <a href="/contact" >Send us a message <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
</div>

<style>
    /* An open panel: a gold rule above, no box, so the text reads as part of the page. */
    .advice {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
    }
    .advice > h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        text-wrap: balance;
    }
    .advice > p {
        font-size: 1rem;
        line-height: 1.65;
        color: var(--dark);
        max-width: 36ch;
        text-wrap: pretty;
    }
    .advice > a {
        margin-top: 0.5rem;
        background-color: var(--accent-ink);
        border-radius: 3rem;
        color: var(--white);
        font-weight: 600;
        padding: 0.875rem 1.5rem;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    .advice > a:hover {
        background-color: var(--accent-ink-hover);
        transform: translateY(-1px);
    }
    .advice > a:active { transform: translateY(1px); }
    .advice > a > i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .advice > a:hover > i { transform: translateX(3px); }
    @media (prefers-reduced-motion: reduce) {
        .advice > a, .advice > a > i { transition: none; }
        .advice > a:hover, .advice > a:active, .advice > a:hover > i { transform: none; }
    }
</style>
