<script>
    /** variant="link" keeps the guide as a quiet secondary path (e.g. beside the contact form). */
    let { variant = 'button' } = $props();
</script>

<div id="new-to-working" class:quiet={variant === 'link'}>
    <h2>New to working with a lawyer?</h2>
    <p>
        It's normal to have questions. We're here to make the process straightforward and comfortable from the start.
    </p>
    <a href="/guide"><span>View Our Guide</span> <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
</div>

<style>
    /* An open panel: a gold rule above, no box, so the text reads as part of the page. */
    #new-to-working {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
    }
    #new-to-working > h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        text-wrap: balance;
    }
    #new-to-working > p {
        font-size: 1rem;
        line-height: 1.65;
        color: var(--dark);
        max-width: 36ch;
        text-wrap: pretty;
    }
    #new-to-working > a {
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
        transition: background-color 150ms ease;
    }
    #new-to-working > a:hover { background-color: var(--accent-ink-hover); }
    #new-to-working > a > i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    #new-to-working > a:hover > i { transform: translateX(3px); }

    /* the quiet variant: a text link, the guide as a secondary path */
    #new-to-working.quiet > a {
        margin-top: 0.25rem;
        background: none;
        border-radius: 0;
        padding: 0.25rem 0;
        color: var(--accent-ink);
    }
    /* only the words are underlined, not the arrow */
    #new-to-working.quiet > a > span {
        text-decoration: underline;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.3em;
        transition: text-decoration-color 150ms ease;
    }
    #new-to-working.quiet > a:hover {
        background: none;
        color: var(--accent-ink-hover);
    }
    #new-to-working.quiet > a:hover > span { text-decoration-color: currentColor; }
    @media (prefers-reduced-motion: reduce) {
        #new-to-working > a, #new-to-working > a > i { transition: none; }
        #new-to-working > a:hover > i { transform: none; }
    }
</style>
