<script>
    /*
     * From a guide to the practice-area page it belongs to: the area's own one-line summary and a
     * link. Same open style as the Advice panel. `area` is a practice area from #lib/expertise.js.
     */
    let { area } = $props();
</script>

<section class="practice-panel">
    <h2>Our {area.label} practice</h2>
    <p>{area.lede}</p>
    <a href="/expertise/{area.id}"><span>See {area.label}</span> <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
</section>

<style>
    .practice-panel {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
    }
    .practice-panel > h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        text-wrap: balance;
    }
    .practice-panel > p {
        font-size: 1rem;
        line-height: 1.65;
        color: var(--dark);
        max-width: 36ch;
        text-wrap: pretty;
    }
    .practice-panel > a {
        margin-top: 0.25rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.25rem 0;
        color: var(--accent-ink);
        font-weight: 600;
        text-decoration: none;
    }
    .practice-panel > a > span {
        text-decoration: underline;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.3em;
        transition: text-decoration-color 150ms ease;
    }
    .practice-panel > a:hover { color: var(--accent-ink-hover); }
    .practice-panel > a:hover > span { text-decoration-color: currentColor; }
    .practice-panel > a > i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .practice-panel > a:hover > i { transform: translateX(3px); }
    @media (prefers-reduced-motion: reduce) {
        .practice-panel > a > span, .practice-panel > a > i { transition: none; }
        .practice-panel > a:hover > i { transform: none; }
    }
</style>
