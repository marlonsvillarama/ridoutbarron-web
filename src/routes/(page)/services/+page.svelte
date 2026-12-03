<script>
// @ts-nocheck
    import { onMount, tick } from "svelte";
    import Hero from "#lib/components/hero.svelte";
    import { reasons, audiences, timings, getReason } from "#lib/questionnaire.js";
    import { getSituation, guideLabels } from "#lib/situations.js";
    import { practiceAreas, people } from "#lib/expertise.js";
    import { getPost } from "#lib/posts.js";
    import { office } from "#lib/office.js";

    const areaById = Object.fromEntries(practiceAreas.map(a => [a.id, a]));

    let answers = $state({ about: null, who: null, when: null, situation: null });
    let step = $state(0);
    let headingEl = $state();

    let reason = $derived(getReason(answers.about));
    // Four questions unless the visitor says they're not sure, which has no situations to pick from.
    let steps = $derived(['about', 'who', 'when', ...(reason && !reason.situations.length ? [] : ['situation'])]);
    let current = $derived(step < steps.length ? steps[step] : 'result');
    let total = $derived(steps.length);

    let area = $derived(reason?.area ? areaById[reason.area] : null);
    let situation = $derived(answers.situation && answers.situation !== 'other' ? getSituation(answers.situation) : null);
    let team = $derived(
        // lawyers only, as on the practice-area pages; staff support their work
        (situation?.people ?? area?.people ?? ['peter', 'jacqui']).map(slug => people[slug]).filter(p => p?.group === 'lawyers').slice(0, 3)
    );
    let guide = $derived.by(() => {
        const post = situation?.guide ? getPost(situation.guide) : null;
        return post ? { link: post.link, label: guideLabels[situation.guide] ?? post.title } : null;
    });
    let urgent = $derived(answers.when === 'deadline');
    let contactHref = $derived.by(() => {
        const q = new URLSearchParams();
        if (area) q.set('area', area.id);
        if (situation) q.set('situation', situation.id);
        if (urgent) q.set('urgent', '1');
        if (answers.who) q.set('for', answers.who);
        const s = q.toString();
        return s ? `/contact?${s}` : '/contact';
    });

    const optionsFor = (key) => {
        if (key === 'about') return reasons.map(r => ({ key: r.key, label: r.label, detail: r.detail }));
        if (key === 'who') return audiences;
        if (key === 'when') return timings;
        if (key === 'situation') {
            return [
                ...reason.situations.map(getSituation).filter(Boolean).map(s => ({ key: s.id, label: `“${s.question}”` })),
                { key: 'other', label: 'None of these, it’s something else' }
            ];
        }
        return [];
    };

    const QUESTIONS = {
        about: { title: 'What’s brought you here today?', hint: 'Pick the one that fits best. You can change it later.' },
        who: { title: 'Who is this for?', hint: null },
        when: { title: 'How soon do you need help?', hint: 'If there’s a court date or a deadline, we’ll show you the quickest way to reach us.' },
        situation: { title: 'Which of these sounds closest?', hint: 'Pick the closest. If none fit, that’s fine.' }
    };

    const focusHeading = async () => {
        await tick();
        headingEl?.focus();
    };
    const next = () => {
        if (!answers[current]) return;
        step += 1;
        focusHeading();
    };
    const back = () => {
        if (step > 0) {
            step -= 1;
            focusHeading();
        }
    };
    const goTo = (key) => {
        step = steps.indexOf(key);
        focusHeading();
    };
    const restart = () => {
        answers = { about: null, who: null, when: null, situation: null };
        step = 0;
        focusHeading();
    };

    // Changing the first answer invalidates a situation picked for a different reason.
    const chooseAbout = (key) => {
        if (answers.about !== key) answers.situation = null;
        answers.about = key;
    };

    const labelOf = (key, value) => optionsFor(key).find(o => o.key === value)?.label ?? '';

    onMount(() => {
        const about = new URLSearchParams(window.location.search).get('about');
        if (about && getReason(about)) {
            answers.about = about;
            step = 1;
        }
    });
</script>

<svelte:head>
	<title>Find the Right Lawyer | Ridout Barron</title>
	<meta name="description" content="Answer a few quick questions and we’ll point you to the right person at Ridout Barron." />
</svelte:head>

<!-- The site's dark hero, short: the first question starts on the first screen. -->
<Hero
    title={['Find the Right Lawyer']}
    blurb="A few quick questions, then we’ll point you to the person who can help."
    media="ground"
    short
    actions={false}
/>

<div class="page-main container services">
    <noscript>
        <p class="noscript">
            This questionnaire needs JavaScript. You can still <a href="/contact">send us a message</a>
            or call <a href={office.phoneHref}>{office.phoneShort}</a>.
        </p>
    </noscript>

    <div class="layout">
        <section class="flow" class:done={current === 'result'}>
            {#if current !== 'result'}
                {@const q = QUESTIONS[current]}
                <div class="progress">
                    <span>Question {step + 1} of {total}</span>
                    <span class="bar" aria-hidden="true"><span style="width: {((step + 1) / total) * 100}%"></span></span>
                </div>

                <form onsubmit={(e) => { e.preventDefault(); next(); }}>
                    <fieldset>
                        <legend>
                            <h2 tabindex="-1" bind:this={headingEl}>{q.title}</h2>
                            {#if q.hint}<span class="hint">{q.hint}</span>{/if}
                        </legend>

                        <div class="options">
                            {#each optionsFor(current) as option (option.key)}
                                <label class="option" class:selected={answers[current] === option.key}>
                                    <input type="radio" name={current} value={option.key}
                                        checked={answers[current] === option.key}
                                        onchange={() => current === 'about' ? chooseAbout(option.key) : (answers[current] = option.key)} />
                                    <span class="mark" aria-hidden="true"></span>
                                    <span class="text">
                                        <span class="label">{option.label}</span>
                                        {#if option.detail}<span class="detail">{option.detail}</span>{/if}
                                    </span>
                                </label>
                            {/each}
                        </div>
                    </fieldset>

                    <div class="nav">
                        {#if step > 0}
                            <button type="button" class="back" onclick={back}>
                                <i class="ph ph-arrow-left" aria-hidden="true"></i> <span>Back</span>
                            </button>
                        {/if}
                        <button type="submit" class="next" disabled={!answers[current]}>
                            {step + 1 === total ? 'See where to start' : 'Next'}
                        </button>
                    </div>
                </form>
            {:else}
                <div class="result">
                    <h2 tabindex="-1" bind:this={headingEl}>
                        {#if area}Here’s where we’d start{:else}That’s fine. Let’s talk it through.{/if}
                    </h2>

                    <dl class="summary">
                        <div><dt>About</dt><dd>{reason?.label}</dd><button type="button" onclick={() => goTo('about')}>Change</button></div>
                        <div><dt>For</dt><dd>{labelOf('who', answers.who)}</dd><button type="button" onclick={() => goTo('who')}>Change</button></div>
                        <div><dt>When</dt><dd>{labelOf('when', answers.when)}</dd><button type="button" onclick={() => goTo('when')}>Change</button></div>
                        {#if area}<div><dt>Area</dt><dd>{area.label}</dd><span></span></div>{/if}
                    </dl>

                    {#if urgent}
                        <div class="urgent">
                            <p><strong>With a court date or deadline, please call us today.</strong> Time limits can be short, and a phone call is the fastest way to get your matter in front of a lawyer.</p>
                            <a class="call" href={office.phoneHref}><i class="ph ph-phone" aria-hidden="true"></i> Call {office.phoneShort}</a>
                        </div>
                    {/if}

                    <div class="match">
                        <div class="what">
                            {#if situation}
                                <h3>“{situation.question}”</h3>
                                <p class="answer">{situation.answer}</p>
                                <ol class="steps">
                                    {#each situation.steps as text, i}
                                        <li class:first={i === 0}><span>{#if i === 0}<strong>This week:</strong>{' '}{/if}{text}</span></li>
                                    {/each}
                                </ol>
                            {:else if area}
                                <p class="answer">{area.lede}</p>
                                <p class="answer">Tell us briefly what’s going on, in your own words. We’ll read it and come back to you with the next step.</p>
                            {:else}
                                <p class="answer">Plenty of people aren’t sure which kind of lawyer they need. Tell us briefly what’s going on, in your own words, and we’ll work out the right person with you.</p>
                            {/if}
                        </div>

                        <aside class="who">
                            <h3 class="who-heading">Who you’ll talk to</h3>
                            <ul class="people">
                                <!-- everyone the same size: no one lawyer is "the lead" (messages go to the shared inbox) -->
                                {#each team as person (person.slug)}
                                    <li>
                                        <a href={person.link}>
                                            <img src={person.image} alt="" width="56" height="56" loading="lazy" />
                                            <span>
                                                <span class="name">{person.name}</span>
                                                <span class="role">{person.role}</span>
                                            </span>
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                            <a class="cta" href={contactHref}>Send us a message</a>
                            {#if !urgent}
                                <p class="or">or call <a href={office.phoneHref}>{office.phoneShort}</a></p>
                            {/if}
                            {#if guide}
                                <a class="link" href={guide.link}>Read: {guide.label}</a>
                            {/if}
                            {#if area}
                                <a class="link" href="/expertise/{area.id}">About our {area.label} practice</a>
                            {/if}
                        </aside>
                    </div>

                    <button type="button" class="restart" onclick={restart}>
                        <i class="ph ph-arrow-counter-clockwise" aria-hidden="true"></i> <span>Start over</span>
                    </button>
                </div>
            {/if}
        </section>

        {#if current !== 'result'}
            <aside class="talk" aria-label="Prefer to talk?">
                <h2>Prefer to talk?</h2>
                <p>You don’t have to answer any of this. Call us and we’ll take it from there.</p>
                <a class="talk-phone" href={office.phoneHref}><i class="ph ph-phone" aria-hidden="true"></i> <span>{office.phoneShort}</span></a>
                <p class="hours">{office.hoursShort}</p>
            </aside>
        {/if}
    </div>
</div>

<style>
    .services {
        margin: 0 auto;
        padding: var(--section-space) 0;
    }
    .noscript {
        background: var(--accent-very-light);
        border-radius: 0.5rem;
        padding: 1rem 1.25rem;
        margin-bottom: 2rem;
    }
    .noscript a { color: var(--accent-ink); font-weight: 600; }
    .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
    }
    @media (min-width: 64rem) {
        .layout {
            grid-template-columns: minmax(0, 44rem) minmax(0, 20rem);
            justify-content: space-between;
            gap: 4rem;
            align-items: start;
            /* the questions and the sidebar sit together in the centre (44rem + 4rem + 20rem) */
            max-width: 68rem;
            margin-inline: auto;
        }
        .layout:has(.flow.done) { grid-template-columns: minmax(0, 1fr); }
        .talk { position: sticky; top: 7rem; margin-top: 3.25rem; }
    }
    /* the site's open sidebar panel: a gold rule, a serif heading, no box */
    .talk {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
    }
    .talk h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.75rem;
    }
    .talk p { color: var(--dark); line-height: 1.65; }
    /* the number large in the serif, as on the contact page */
    .talk-phone {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        margin: 1rem 0 0.375rem;
        color: var(--darkest);
        font: 400 clamp(1.625rem, 2.2vw, 1.875rem)/1.2 var(--font-serif);
        letter-spacing: -0.02em;
        text-decoration: none;
    }
    .talk-phone > i { color: var(--accent-ink); font-size: 0.8em; }
    .talk-phone:hover { color: var(--accent-ink); }
    /* only the number underlines, never the icon */
    .talk-phone:hover > span { text-decoration: underline; text-underline-offset: 0.2em; }
    .talk .hours { font-size: 0.9375rem; color: var(--text-muted); }

    .progress {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 0.9375rem;
        color: var(--text-muted);
        margin-bottom: 1.5rem;
    }
    .bar {
        flex: 1;
        max-width: 12rem;
        height: 3px;
        background: var(--accent-lightest);
        border-radius: 3px;
        overflow: hidden;
    }
    .bar > span {
        display: block;
        height: 100%;
        background: var(--accent);
        transition: width 400ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    fieldset { border: 0; }
    legend { padding: 0; width: 100%; }
    legend h2,
    .result h2 {
        font: 500 clamp(1.75rem, 3.5vw, 2.5rem)/1.15 var(--font-serif);
        letter-spacing: -0.02em;
        color: var(--darkest);
        text-wrap: balance;
        outline: none;
    }
    .hint {
        display: block;
        margin-top: 0.5rem;
        color: var(--dark);
    }

    .options {
        margin-top: 1.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.625rem;
    }
    .option {
        position: relative;
        display: grid;
        grid-template-columns: 1.375rem minmax(0, 1fr);
        gap: 1rem;
        align-items: start;
        padding: 1rem 1.25rem;
        border: 1px solid var(--accent-lighter);
        border-radius: 0.5rem;
        background: var(--white);
        cursor: pointer;
        transition: border-color 150ms ease, background-color 150ms ease;
    }
    .option:hover { border-color: var(--accent); }
    /* chosen: the brand's gold, never black */
    .option.selected {
        border-color: var(--accent-ink);
        background: var(--accent-very-light);
        box-shadow: inset 0 0 0 1px var(--accent-ink);
    }
    .option input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
    }
    .option:has(input:focus-visible) {
        outline: 2px solid var(--focus);
        outline-offset: 3px;
    }
    .mark {
        width: 1.375rem;
        height: 1.375rem;
        margin-top: 0.125rem;
        border-radius: 50%;
        border: 2px solid var(--accent-ink);
        display: grid;
        place-items: center;
        transition: border-color 150ms ease;
    }
    .option.selected .mark { border-color: var(--accent-ink); }
    .option.selected .mark::after {
        content: "";
        width: 0.625rem;
        height: 0.625rem;
        border-radius: 50%;
        background: var(--accent-ink);
    }
    .text { display: flex; flex-direction: column; gap: 0.125rem; }
    .label {
        font-size: 1.125rem;
        font-weight: 500;
        color: var(--darkest);
        line-height: 1.4;
    }
    .detail { font-size: 0.9375rem; color: var(--text-muted); }

    .nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-top: 2rem;
    }
    .next {
        margin-left: auto;
        background: var(--accent-ink);
        color: var(--white);
        border: 0;
        border-radius: 3rem;
        cursor: pointer;
        font: 600 1rem var(--font-default);
        min-height: 3rem;
        padding: 0.75rem 2rem;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    /* the site's button: steps up on hover, presses on click */
    .next:hover:not(:disabled) { background: var(--accent-ink-hover); transform: translateY(-1px); }
    .next:active:not(:disabled) { transform: translateY(1px); }
    .next:disabled {
        cursor: not-allowed;
        background: var(--light);
        color: var(--text-muted);
    }
    .back,
    .restart,
    .summary button {
        background: none;
        border: 0;
        cursor: pointer;
        color: var(--accent-ink-hover);
        font: 600 1rem var(--font-default);
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0;
    }
    /* only the words underline, never the icon */
    .back:hover > span, .restart:hover > span, .summary button:hover {
        text-decoration: underline;
        text-underline-offset: 0.2em;
    }

    /* ── Result ─────────────────────────────────────────────── */
    /* The result keeps one measure: summary, urgent box and match share a right edge. */
    .result { max-width: 64rem; }
    .summary {
        margin: 1.5rem 0 2rem;
        border-top: 1px solid var(--accent-lightest);
    }
    .summary > div {
        display: grid;
        grid-template-columns: 5rem minmax(0, 1fr) auto;
        gap: 1rem;
        align-items: baseline;
        padding: 0.625rem 0;
        border-bottom: 1px solid var(--accent-lightest);
    }
    .summary dt { font-size: 0.875rem; color: var(--text-muted); }
    .summary dd { color: var(--darkest); }
    .summary button { font-size: 0.875rem; padding: 0; }

    .urgent {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem 2rem;
        background: var(--charcoal);
        color: var(--white);
        border-radius: 0.75rem;
        padding: 1.5rem 1.75rem;
        margin-bottom: 2rem;
    }
    .urgent p { max-width: 38rem; color: var(--accent-lightest); }
    .urgent strong { color: var(--white); }
    /* the hero's button, on the charcoal */
    .call {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--accent-ink);
        color: var(--white);
        border-radius: 3rem;
        font-weight: 600;
        padding: 0.875rem 1.5rem;
        text-decoration: none;
        white-space: nowrap;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    .call:hover { background: var(--accent-ink-hover); transform: translateY(-1px); }
    .call:active { transform: translateY(1px); }
    .urgent :focus-visible { outline-color: var(--focus-on-dark); }

    .match {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2rem;
    }
    @media (min-width: 48rem) {
        .match {
            grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
            gap: clamp(2rem, 5vw, 4rem);
            align-items: start;
        }
    }
    .match h3 {
        font: 500 clamp(1.375rem, 2.4vw, 1.75rem)/1.3 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.75rem;
    }
    .answer {
        font-size: 1.0625rem;
        line-height: 1.65;
        color: var(--darker);
        max-width: 36rem;
        margin-bottom: 1rem;
    }
    .steps { list-style: none; counter-reset: step; max-width: 36rem; }
    .steps li {
        counter-increment: step;
        display: grid;
        grid-template-columns: 2.5rem minmax(0, 1fr);
        padding: 0.625rem 0;
        border-top: 1px solid var(--accent-lightest);
        line-height: 1.55;
        color: var(--darker);
    }
    .steps li.first { color: var(--darkest); }
    .steps li::before {
        content: counter(step);
        font: 600 1.5rem/1.1 var(--font-serif);
        color: var(--accent-ink);
    }

    /* an open panel, as in the sidebars: a gold rule, no fill */
    .who {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .match .who .who-heading {
        margin: 0;
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
    }
    .people { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
    .people a { display: flex; align-items: center; gap: 0.875rem; color: var(--darkest); text-decoration: none; }
    .people img { width: 3.5rem; height: 3.5rem; border-radius: 50%; object-fit: cover; object-position: top; flex-shrink: 0; }
    .people .name { display: block; font-weight: 600; line-height: 1.3; }
    .people a:hover .name { color: var(--accent-ink-hover); }
    .people .role { display: block; font-size: 0.875rem; color: var(--text-muted); }
    .who .cta { align-self: flex-start; font-weight: 600; }
    .or { font-size: 0.9375rem; color: var(--dark); }
    .or a { color: var(--accent-ink); font-weight: 600; white-space: nowrap; }
    .link {
        font-size: 0.9375rem;
        color: var(--accent-ink-hover);
        text-underline-offset: 0.2em;
    }
    .restart { margin-top: 2.5rem; }
    @media (prefers-reduced-motion: reduce) {
        .next, .call, .bar > span { transition: none; }
        .next:hover:not(:disabled), .next:active:not(:disabled), .call:hover, .call:active { transform: none; }
    }
    @media (max-width: 47.99rem) {
        .who .cta { align-self: stretch; text-align: center; }
        .next { flex: 1; }
    }
</style>
