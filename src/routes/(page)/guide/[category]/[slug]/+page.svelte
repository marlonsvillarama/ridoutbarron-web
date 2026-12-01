<script>
// @ts-nocheck

    import Hero from "#lib/components/page/hero.svelte";
    import ContactForm from "#lib/components/form/contact-form.svelte";
    import LinkList from "#lib/components/guide/link-list.svelte";
    import PracticePanel from "#lib/components/guide/practice-panel.svelte";
    import { getPracticeArea } from "#lib/expertise.js";
    import { office } from "#lib/office.js";

    let { data } = $props();

    let dateText = $derived(
        (new Date(`${data.meta.date}T12:00:00`)).toLocaleDateString('en-CA', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    );
    let area = $derived(getPracticeArea(data.meta.categorySlug));
</script>

<svelte:head>
	<title>Ridout Barron - Barristers & Solicitors | {data.meta.title}</title>
</svelte:head>

<Hero
    background="/images/page/peak.avif"
    title={data.meta.title}
    size="compact"
/>

<div class="page-main article container">
    <nav class="back" aria-label="Breadcrumb">
        <a href="/guide">Guides & Resources</a>
        <i class="ph ph-caret-right" aria-hidden="true"></i>
        <a href="/guide/{data.meta.categorySlug}">{data.meta.category}</a>
    </nav>
    <!-- <Crumbs items={[
        // { link: "/", title: "Home" },
        { link: "/guide", title: "Guide & Resources" },
        { link: `/guide/${data.meta.categorySlug}`, title: data.meta.category },
        { link: data.meta.link, title: data.meta.title },
    ]} /> -->
    
    <div class="split">
        <div class="content">
            <div class="header">
                <!-- <h1>{data.meta.title}</h1> -->
                <span class="subheader">
                    <time datetime={data.meta.date}>{dateText}</time>
                    {#if data.meta.duration}<span aria-hidden="true">·</span> <span>{data.meta.duration} minute read</span>{/if}
                </span>
            </div>

            <data.content />

            <!-- The article ends on the short form: it carries the article and its area to the firm's
                 shared inbox, so the reader can ask in their own words without starting over. -->
            <section class="ask" aria-labelledby="ask-heading">
                <h2 id="ask-heading">Have a question about this?</h2>
                <p>
                    This guide is general information, not legal advice for your situation.
                    {#if area}Our {area.label} team can look at your circumstances and explain your options.{:else}Our team can look at your circumstances and explain your options.{/if}
                </p>
                <div class="card">
                    <ContactForm catalog={data.catalog} variant="short" area={area?.id ?? ''} from={data.meta.slug} />
                </div>
                <p class="call">
                    Prefer to talk? Call <a href={office.phoneHref}>{office.phoneShort}</a>, {office.hoursShort}.
                </p>
            </section>
        </div>

        <aside>
            {#if area}<PracticePanel {area} />{/if}
            <LinkList title="More in this category" items={data.related} />
            <LinkList title="Browse categories"
                items={data.categories.map(c => ({ link: c.link, title: c.name }))} />
        </aside>
    </div>
</div>

<style>
    .article {
        /* margin: 7rem auto 5rem; */
        margin: 0 auto;
        /* padding-top: 7rem; */
        padding-bottom: var(--section-space);
    }
    .article > .back {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9375rem;
    }
    .article > .back > i { color: var(--text-muted); }
    .article > .back > a {
        color: var(--accent-ink);
        font-weight: 500;
        padding: 0.5rem 0;
        text-underline-offset: 0.2em;
    }
    /* The article's ending: a gold rule, the question, then the short form on a white card. */
    .article > .split > .content > .ask {
        margin-top: 3rem;
        padding-top: 2rem;
        border-top: 2px solid var(--accent);
    }
    .article > .split > .content > .ask > h2 {
        font: 500 clamp(1.5rem, 2.5vw, 1.875rem)/1.25 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.5rem;
    }
    .article > .split > .content > .ask > p {
        color: var(--dark);
        line-height: 1.65;
        margin-bottom: 1.5rem;
        max-width: 60ch;
    }
    .article > .split > .content > .ask > .card {
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 1rem;
        padding: clamp(1.25rem, 3vw, 2rem);
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.06);
    }
    .article > .split > .content > .ask > p.call {
        margin: 1.25rem 0 0;
        font-size: 0.9375rem;
    }
    .article > .split > .content > .ask > p.call > a {
        color: var(--accent-ink);
        font-weight: 600;
        white-space: nowrap;
        text-underline-offset: 0.2em;
    }
    .article > .split {
        display: flex;
        flex-direction: column;
        gap: 3rem;
        margin-top: 2rem;
    }
    /* Wide screens: the text and sidebar sit together in the centre (40rem + 5rem + 22rem),
       with the breadcrumb on the text's left edge. */
    @media (min-width: 60rem) {
        .article > .back,
        .article > .split {
            max-width: 68rem;
            margin-inline: auto;
        }
        .article > .split {
            flex-direction: row;
            align-items: flex-start;
            justify-content: space-between;
            gap: clamp(3rem, 5vw, 5rem);
        }
    }
    .article > .split > .content {
        flex: 1;
        max-width: 40rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .article > .split > .content > .header {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding-bottom: 2rem;
        border-bottom: 1px solid var(--accent-lightest);
    }
    .article > .split > .content > .header > .subheader {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        font-size: 0.9375rem;
        color: var(--text-muted);
    }
    :global(.article > .split > .content > h2) {
        margin-top: 1rem;
        font-weight: 500;
    }
    :global(.article > .split > .content > p) {
        color: var(--darker);
        font-size: 1.0625rem;
        line-height: 1.75;
    }
    :global(.article > .split > .content > p.summary) {
        font: 400 1.25rem var(--font-serif);
        line-height: 2rem;
        margin-bottom: 1rem;
    }
    :global(.article > .split > .content > aside.callout) {
        background-color: var(--accent-very-light);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.5rem;
        color: var(--darkest);
        font-size: 1.0625rem;
        line-height: 1.65;
        padding: 1.25rem 1.5rem;
        margin: 0.5rem 0 1rem;
    }
    :global(.article > .split > .content > aside.callout > strong:first-child) {
        display: block;
        font: 600 1.125rem var(--font-serif);
        margin-bottom: 0.25rem;
    }
    :global(.article > .split > .content > blockquote) {
        background-color: var(--dark);
        width: min(30rem, 100%);
        margin: 1rem auto;
        padding: clamp(1rem, 2vw, 2rem) clamp(2rem, 2vw, 3rem);
        font: 400 clamp(1.25rem, 3vw, 1.5rem) var(--font-serif);
        line-height: 2.75rem;
        /* color: var(--dark); */
        color: var(--white);
        text-align: center;
    }
    :global(.article > .split > .content > blockquote > p) {
        line-height: 2.25rem;
    }
    @media (min-width: 60rem) {
        :global(.article > .split > .content > blockquote) {
            width: 75%;
        }
    }
    :global(.article > .split > .content > ol > li) {
        margin-inline-start: 2rem;
        line-height: 1.5rem;
    }
    /* not sticky: with three panels it can be taller than the screen */
    .article > .split > aside {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
    }
    @media (min-width: 60rem) {
        .article > .split > aside {
            flex: 0 1 22rem;
            min-width: 16rem;
        }
    }
</style>