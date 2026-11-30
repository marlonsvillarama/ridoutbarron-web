<script>
// @ts-nocheck

    import Hero from "#lib/components/page/hero.svelte";
    import Latest from "#lib/components/guide/latest.svelte";
    import Advice from "#lib/components/page/advice.svelte";
    import LinkList from "#lib/components/guide/link-list.svelte";
    import PracticePanel from "#lib/components/guide/practice-panel.svelte";
    import { getPracticeArea } from "#lib/expertise.js";

    let { data } = $props();
    // the practice area this category belongs to ("From The Firm" has none)
    let area = $derived(getPracticeArea(data.category.slug));
</script>

<svelte:head>
    <title>Ridout Barron - Barristers & Solicitors | {data.category.name} Guides</title>
</svelte:head>

<Hero
    background="/images/page/peak.avif"
    title={data.category.name}
    description="{data.category.count} plain-language {data.category.count === 1 ? 'guide' : 'guides'} from our Guides & Resources"
    size="compact"
/>

<div class="page-main category container">
    <!-- <div class="back">
        <i class="ph ph-caret-double-left"></i>
        <a href="/guide" title="Guides & Resources">All Categories</a>
    </div> -->
    <!-- <Crumbs items={[
        { link: "/guide", title: "Guide & Resources" },
        { link: data.category.link, title: data.category.name },
    ]} /> -->

    <!-- <div class="header"> -->
        <!-- <div class="title">
            <h1>{data.category.name}</h1>
            <span class="subheader">{data.category.count} {data.category.count === 1 ? 'article' : 'articles'}</span>
        </div> -->
        <!-- <SearchBox onsearch={() => {}} /> -->
    <!-- </div> -->

    <nav class="back" aria-label="Breadcrumb">
        <a href="/guide"><i class="ph ph-arrow-left" aria-hidden="true"></i> All guides & resources</a>
    </nav>

    <div class="split">
        <div class="list">
            {#each data.posts as post (post.slug)}
                <Latest {...post} level={2} />
            {/each}
        </div>

        <aside>
            <Advice />
            {#if area}<PracticePanel {area} />{/if}
            <LinkList title="Other categories"
                items={data.categories.filter(c => c.slug !== data.category.slug).map(c => ({ link: c.link, title: c.name }))} />
            <!-- <ul>
                {#each data.categories as cat (cat.slug)}
                    <li class:active={cat.slug === data.category.slug}>
                        <a href={cat.link}>{cat.name}</a> <span>({cat.count})</span>
                    </li>
                {/each}
            </ul> -->
        </aside>
    </div>
</div>

<style>
    .category {
        /* margin: 7rem auto 5rem; */
        margin: 0 auto;
        /* padding-top: 7rem; */
        padding-bottom: 5rem;
    }
    /* .categories > .split {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    @media (min-width: 40rem) {
        .categories > .split {
            flex-direction: row;
            flex-wrap: wrap;
        }
    } */
    .category > .split {
        display: flex;
        flex-direction: column;
        gap: 3rem;
    }
    @media (min-width: 60rem) {
        .category > .split {
            flex-direction: row;
            /* flex-wrap: wrap; */
            align-items: flex-start;
            gap: 5rem;
        }
    }
    .category > .split > .list {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }
    /* not sticky: with three panels it can be taller than the screen */
    .category > .split > aside {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
    }
    @media (min-width: 60rem) {
        .category > .split > aside {
            width: min(30%, 22rem);
        }
    }
    .back { margin-bottom: 2rem; }
    .back > a {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--accent-ink);
        font-weight: 600;
        text-decoration: none;
    }
    .back > a:hover { text-decoration: underline; text-underline-offset: 0.2em; }
</style>
