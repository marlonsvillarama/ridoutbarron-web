<script>
    /*
     * A sidebar list of links (related articles, categories), in the same open style as the
     * Advice panel: a gold rule, a heading, plain links. Quiet on purpose, so it never outweighs
     * the page's own call to action.
     */
    let { title = '', items = [] } = $props();
</script>

{#if items.length}
    <section class="link-list">
        <h2>{title}</h2>
        <ul>
            {#each items as item (item.link)}
                <li><a href={item.link}>{item.title}</a></li>
            {/each}
        </ul>
    </section>
{/if}

<style>
    .link-list {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
    }
    .link-list > h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.75rem;
    }
    .link-list > ul {
        list-style: none;
        display: grid;
    }
    .link-list > ul > li + li { border-top: 1px solid var(--accent-lightest); }
    .link-list a {
        display: block;
        padding: 0.75rem 0;
        color: var(--darker);
        font-size: 1rem;
        line-height: 1.45;
        text-decoration: none;
        transition: color 150ms ease;
    }
    .link-list a:hover {
        color: var(--accent-ink);
        text-decoration: underline;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.25em;
    }
    @media (prefers-reduced-motion: reduce) {
        .link-list a { transition: none; }
    }
</style>
