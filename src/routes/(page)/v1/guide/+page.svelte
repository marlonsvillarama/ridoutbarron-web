<script>
// @ts-nocheck

    import Hero from "#lib/components/page/hero.svelte";
    import Advice from "#lib/components/page/advice.svelte";
    import Latest from "#lib/components/guide/latest.svelte";
    import LinkList from "#lib/components/guide/link-list.svelte";
    import { getCategories } from "#lib/posts.js";

    let { data } = $props();
    const featuredArticles = data.posts.filter(d => d.featured === true).slice(0, 3);
    const articleCategories = getCategories();

    let query = $state('');
    const normalize = (v = '') => v.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    let terms = $derived(normalize(query).split(/\s+/).filter(Boolean));
    let results = $derived(
        terms.length === 0 ? [] : data.posts.filter(post => {
            const haystack = normalize(`${post.title} ${post.brief ?? ''} ${post.category}`);
            return terms.every(t => haystack.includes(t));
        })
    );
    let grouped = $derived(articleCategories.map(c => ({
        ...c,
        posts: data.posts.filter(p => p.categorySlug === c.slug)
    })));
</script>

<!-- The earlier /guide, kept at /v1/guide for comparison (photo banner, light intro). -->
<svelte:head>
    <meta name="robots" content="noindex" />
	<title>Ridout Barron - Barristers & Solicitors | Guides & Resources</title>
</svelte:head>

<Hero
    background="/images/page/peak.avif"
    title="Guides & Resources"
    description="Clear, plain-language answers to help you understand before you need to ask"
/>

<!-- The firm's lattice, held in the open corner beside the intro and gone before the text. -->
<div class="body pattern">
<div class="page-main guide container" id="guide">
    <p class="summary">
        Legal processes can feel unfamiliar and overwhelming. Our guide explains common questions, key terms, and what to expect at each step in plain language, so you can make informed decisions with confidence.
    </p>

    <search class="search" aria-label="Search the guide">
        <label for="guide-search">Search {data.posts.length} articles</label>
        <div class="search-box">
            <i class="ph ph-magnifying-glass" aria-hidden="true"></i>
            <input type="search" id="guide-search" bind:value={query}
                placeholder="Try “probate” or “lawsuit”" autocomplete="off" />
        </div>
    </search>

    {#if terms.length}
        <section class="results" aria-labelledby="results-heading">
            <h2 id="results-heading" aria-live="polite">
                {results.length === 0 ? 'No articles match' : `${results.length} ${results.length === 1 ? 'article matches' : 'articles match'}`} “{query.trim()}”
            </h2>
            {#if results.length}
                <div class="list">
                    {#each results as article (article.slug)}
                        <Latest {...article} />
                    {/each}
                </div>
            {:else}
                <p class="empty">
                    Try a broader word, or <button type="button" class="text-button" onclick={() => query = ''}>browse all articles</button>.
                    If your question isn't covered, <a href="/contact">ask us directly</a>.
                </p>
            {/if}
        </section>
    {:else}
        <div class="split">
            <div class="content">
                <section class="latest" aria-labelledby="featured-heading">
                    <h2 id="featured-heading">Featured Articles</h2>
                    <div class="list">
                        {#each featuredArticles as article (article.slug)}
                            <Latest {...article} />
                        {/each}
                    </div>
                </section>

                <section class="all" aria-labelledby="all-heading">
                    <h2 id="all-heading">All Articles</h2>
                    {#each grouped as group (group.slug)}
                        <div class="group">
                            <h3><a href={group.link}>{group.name}</a></h3>
                            <ul>
                                {#each group.posts as post (post.slug)}
                                    <li><a href={post.link}>{post.title}</a></li>
                                {/each}
                            </ul>
                        </div>
                    {/each}
                </section>
            </div>

            <aside>
                <Advice />
                <!-- the same list as "Other categories" on the category pages -->
                <LinkList title="Browse by category"
                    items={articleCategories.map(c => ({ link: c.link, title: c.name }))} />
            </aside>
        </div>
    {/if}
</div>
</div>

<style>
    /* the shared .pattern layer (static/styles/v2.css), with the seamless tile, anchored top-right */
    .body {
        position: relative;
        isolation: isolate;
        margin-top: calc(-1 * var(--section-space));   /* cancels the hero's margin-bottom (page/hero.svelte): the lattice meets the photo */
        padding-top: var(--section-space);             /* …and puts the same gap back inside */
        --pattern-color: var(--accent);
        --pattern-opacity: 0.2;
        --pattern-position: 100% 0;
        --pattern-fade: radial-gradient(ellipse 55% 560px at 100% 0%, #000 0%, rgb(0 0 0 / 0.35) 50%, transparent 100%);
    }
    @media (max-width: 51.99rem) {
        .body { --pattern-fade: radial-gradient(ellipse 100% 200px at 100% 0%, #000 0%, transparent 100%); }
    }
    .guide {
        display: flex;
        flex-direction: column;
        gap: 3rem;
        /* margin: 3rem auto 5rem; */
        margin: 0 auto;
        padding-bottom: var(--section-space);
        scroll-margin-top: 6rem;
    }
    .page-main > p.summary {
        max-width: 38rem;
        /* color: var(--darker);
        font: 400 clamp(1.25rem, 3vw, 1.5vw) var(--font-default);
        line-height: clamp(1.25rem, 3vw, 2.5vw);
        margin-bottom: 0rem; */
        font: 500 1.25rem var(--font-serif);
        letter-spacing: -0.25px;
        line-height: 2.25rem;
        margin-bottom: 1rem;
    }

    .guide h2 {
        font: 700 clamp(1.375rem, 2.5vw, 1.75rem) var(--font-serif);
        color: var(--darkest);
        text-wrap: balance;
        margin-bottom: 1rem;
    }

    .guide > .split {
        display: flex;
        flex-direction: column;
        gap: 3rem;
    }
    @media (min-width: 60rem) {
        .guide > .split {
            flex-direction: row;
            align-items: flex-start;
            gap: 5rem;
        }
    }
    .guide > .split > .content {
        /* border: 1px solid red; */
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 3rem;
    }
    .latest > .list {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }
    .guide > .split > aside {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;   /* as on the category pages */
        position: sticky;
        top: 6rem;
    }
    @media (min-width: 60rem) {
        .guide > .split > aside {
            width: min(30%, 30rem);
        }
    }

    .search {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        max-width: 40rem;
    }
    .search > label {
        font-weight: 600;
        color: var(--darkest);
    }
    .search-box { position: relative; }
    .search-box > i {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--accent-ink);
        font-size: 1.25rem;
        pointer-events: none;
    }
    .search-box > input {
        width: 100%;
        background-color: var(--off-white);
        border: 1px solid var(--accent-lighter);
        border-radius: 3rem;
        color: var(--darkest);
        font: 400 1rem var(--font-default);
        padding: 0.875rem 1.25rem 0.875rem 2.75rem;
    }
    .search-box > input::placeholder { color: var(--text-muted); }
    .search-box > input:hover { border-color: var(--accent); }
    .search-box > input:focus-visible { border-color: var(--accent-ink); }

    .results > .list {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        max-width: 52rem;
    }
    .results > .empty { color: var(--dark); max-width: 60ch; }
    .results > .empty a,
    .text-button {
        color: var(--accent-ink);
        font: inherit;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 0.2em;
        background: none;
        border: 0;
        cursor: pointer;
        padding: 0;
    }

    .all {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    @media (min-width: 40rem) {
        .all { grid-template-columns: 1fr 1fr; }
        .all > h2 { grid-column: 1 / -1; margin-bottom: -1rem; }
    }
    .all .group > h3 {
        font: 600 1.125rem var(--font-default);
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--accent-lighter);
        margin-bottom: 0.75rem;
    }
    .all .group > h3 > a {
        color: var(--darkest);
        text-decoration: none;
    }
    .all .group > h3 > a:hover { color: var(--accent-ink); }
    .all .group > ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    .all .group > ul > li > a {
        color: var(--darker);
        line-height: 1.5;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.2em;
    }
    .all .group > ul > li > a:hover {
        color: var(--accent-ink);
        text-decoration-color: currentColor;
    }
</style>
