<script>
    let {
        brief = 'Brief',
        category = 'category',
        date = '',
        link = '/',
        title = 'Title',
        // reading time in minutes, worked out from the word count in #lib/posts.js
        duration = undefined,
        level = 3
    } = $props();
    let dateText = $derived(
        date ? (new Date(`${date}T12:00:00`)).toLocaleDateString('en-CA', {
            year: 'numeric', month: 'long', day: 'numeric'
        }) : ''
    );
</script>

<article class="latest">
    <svelte:element this={`h${level}`} class="title"><a href={link}>{title}</a></svelte:element>
    <div class="subheader">
        <span class="category">{category}</span>
        {#if dateText}
            <span class="sep" aria-hidden="true">·</span>
            <time datetime={date}>{dateText}</time>
        {/if}
    </div>
    <p class="brief">{brief}</p>
    <!-- the action, with the read time on the same line (as on the featured cards) -->
    <div class="foot">
        <span class="read" aria-hidden="true">Read article <i class="ph ph-arrow-right"></i></span>
        {#if duration}<span class="time">{duration} minute read</span>{/if}
    </div>
</article>

<style>
    .latest {
        background-color: var(--white);
        color: var(--darkest);
        padding: 1.25rem 1.5rem;
        position: relative;
        border: 1px solid var(--accent-lightest);
        border-radius: 0.5rem;
        transition: background-color 200ms ease, border-color 200ms ease;
    }
    .latest:hover {
        background-color: var(--accent-very-light);
        border-color: var(--accent-lighter);
    }
    .latest:has(a:focus-visible) {
        outline: 2px solid var(--focus);
        outline-offset: 3px;
    }
    .latest > .title {
        font: 600 1.25rem var(--font-default);
        letter-spacing: -0.01em;
        line-height: 1.3;
        text-wrap: balance;
    }
    .latest > .title > a {
        color: inherit;
        text-decoration: none;
    }
    .latest > .title > a:focus-visible { outline: none; }
    .latest > .title > a::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
    }
    .latest > .subheader {
        font: 400 0.875rem var(--font-default);
        color: var(--text-muted);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.5rem;
        margin: 0.625rem 0 0.75rem;
    }
    .latest > .subheader > .category {
        color: var(--accent-ink);
        font-weight: 600;
        letter-spacing: 0.02em;
        text-transform: uppercase;
        font-size: 0.8125rem;
    }
    .latest > p.brief {
        line-height: 1.5;
        margin-bottom: 0.75rem;
        font-size: 0.9375rem;
        color: var(--dark);
        max-width: 36rem;
        line-clamp: 3;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .latest > .foot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.25rem 1rem;
    }
    .latest > .foot > .time {
        font-size: 0.875rem;
        color: var(--text-muted);
    }
    .latest > .foot > .read {
        color: var(--accent-ink);
        font: 600 0.875rem var(--font-default);
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
    }
</style>
