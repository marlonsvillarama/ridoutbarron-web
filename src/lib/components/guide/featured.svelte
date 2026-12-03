<script>
    let {
        category = 'Category',
        title = 'Title',
        brief = 'Brief',
        link = '/',
        // reading time in minutes, worked out from the word count in #lib/posts.js
        duration = undefined,
        level = 3
    } = $props();
</script>

<article>
    <div class="content">
        <div class="top">
            <svelte:element this={`h${level}`} class="title">
                <a href={link}>{title}</a>
            </svelte:element>
            <p>{brief}</p>
        </div>
        <!-- the action, with the read time on the same line -->
        <div class="foot">
            <span class="read-link" aria-hidden="true">Read article <i class="ph ph-arrow-right"></i></span>
            {#if duration}<span class="time">{duration} minute read</span>{/if}
        </div>
    </div>
</article>

<style>
    article {
        flex: 1;
        display: flex;
        width: 100%;
    }
    article > .content {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: var(--accent-very-light);
        border: 1px solid var(--accent-lightest);
        border-radius: 0.5rem;
        padding: 1.5rem 1.75rem;
        width: 100%;
        transition: border-color 200ms ease, box-shadow 200ms ease;
    }
    article > .content:hover {
        border-color: var(--accent-lighter);
        box-shadow: 0 8px 24px -12px rgb(27 27 27 / 0.25);
    }
    article > .content:has(a:focus-visible) {
        outline: 2px solid var(--focus);
        outline-offset: 3px;
    }
    article > .content > .top {
        display: flex;
        flex-direction: column;
    }
    article > .content > .top > .title {
        font: 600 1.25rem var(--font-serif);
        line-height: 1.3;
        color: var(--darkest);
        margin-bottom: 0.75rem;
        text-wrap: balance;
        line-clamp: 2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    article > .content > .top > .title > a {
        color: inherit;
        text-decoration: none;
    }
    article > .content > .top > .title > a:focus-visible {
        outline: none;
    }
    /* Stretch the title link over the whole card. */
    article > .content > .top > .title > a::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
    }
    article > .content > .top > p {
        font-size: 0.9375rem;
        color: var(--dark);
        line-height: 1.5;
        line-clamp: 3;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 1.25rem;
    }
    article > .content > .foot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.25rem 1rem;
    }
    article > .content > .foot > .time {
        font-size: 0.875rem;
        color: var(--text-muted);
    }
    article > .content > .foot > .read-link {
        color: var(--accent-ink);
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font: 600 0.875rem var(--font-default);
    }
    article > .content > .foot > .read-link > i {
        transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    article > .content:hover > .foot > .read-link > i {
        transform: translateX(4px);
    }
</style>
