<script>
    import Hero from "#lib/components/hero.svelte";
    import ContactForm from "#lib/components/form/contact-form.svelte";
    import { office } from "#lib/office.js";
    import { accordion } from "#lib/accordion.js";

    /*
     * A practice area's landing page. Every section leads to the short form at the foot
     * (#ask), or to the full form with the visitor's situation or lawyer already named.
     */
    let { data } = $props();
    let area = $derived(data.area);
</script>

<svelte:head>
    <title>{area.title} | Ridout Barron</title>
    <meta name="description" content={area.blurb} />
    <meta name="page-type" content="service" />
    <meta name="site-kind" content="other" />
</svelte:head>

<Hero
    title={[area.label]}
    blurb={area.blurb}
    media="placeholder"
    placeholder={area.photo}
    cta={area.ask}
    ctaHref="#ask"
    callLabel="Call"
/>

<div class="page-main v2 area">
    <!-- Situations in the client's own words; each opens to what to do this week. -->
    <section id="situations" class="screen on-dark pattern" aria-labelledby="situations-heading">
        <div class="container">
            <div class="head">
                <h2 id="situations-heading">Does this sound like you?</h2>
                <p>Pick the one closest to what’s happening. Each has three first steps, and a way to ask us about it directly.</p>
            </div>
            <div class="list">
                {#each data.situations as s, i (s.id)}
                    <details id={s.id} name="situations" open={i === 0} use:accordion>
                        <summary>
                            <span>{s.question}</span>
                            <i class="ph ph-plus" aria-hidden="true"></i>
                        </summary>
                        <div class="answer">
                            <p>{s.answer}</p>
                            <ol>
                                {#each s.steps as step, n}
                                    <li>{#if n === 0}<strong>This week:</strong>{' '}{/if}{step}</li>
                                {/each}
                            </ol>
                            <div class="links">
                                <a class="ask" href="/contact?area={area.id}&situation={s.id}">Ask us about this</a>
                                {#if s.guide}<a href={s.guide.link}>Read: {s.guide.label}</a>{/if}
                            </div>
                        </div>
                    </details>
                {/each}
                <!-- for anyone on the wrong area: the questionnaire points them to the right person -->
                <p class="none">None of these? <a href="/services">Answer a few quick questions</a> and we’ll point you to the right person.</p>
            </div>
        </div>
    </section>

    <section id="services" class="screen" aria-labelledby="services-heading">
        <div class="container">
            <div class="head">
                <h2 id="services-heading">What we handle</h2>
                <p>{area.summary}</p>
            </div>
            <div class="body">
                <ul class="services">
                    {#each area.services as [name, detail]}
                        <li><span class="name">{name}</span>{#if detail}<span class="detail">{detail}</span>{/if}</li>
                    {/each}
                </ul>
                {#if area.when}
                    <div class="when">
                        <h3>When to write or review them</h3>
                        <ul>
                            {#each area.when as item}<li>{item}</li>{/each}
                        </ul>
                    </div>
                {/if}
            </div>
            {#if data.people.length}
                <div class="people">
                    <h3>Who you’ll work with</h3>
                    <ul>
                        {#each data.people as person (person.slug)}
                            <li>
                                <a class="person" href={person.link}>
                                    <span class="photo">
                                        <img src={person.image} alt="Portrait of {person.name}" width="1200" height="1800" loading="lazy" />
                                    </span>
                                    <span class="who">
                                        <span class="name">{person.name}</span>
                                        <span class="role">{person.role}</span>
                                    </span>
                                    <i class="ph ph-arrow-right" aria-hidden="true"></i>
                                </a>
                            </li>
                        {/each}
                    </ul>
                    <a class="more" href="/team">Meet the whole team</a>
                </div>
            {/if}
        </div>
    </section>

    {#if data.guides.length}
        <section id="guides" class="screen" aria-labelledby="guides-heading">
            <div class="container">
                <div class="head">
                    <h2 id="guides-heading">Guides on {area.label.toLowerCase()}</h2>
                    <a class="more" href="/guide">All guides</a>
                </div>
                <ul class="guides">
                    {#each data.guides as post (post.slug)}
                        <li>
                            <a class="guide" href={post.link}>
                                {#if post.duration}<span class="meta">{post.duration} minute read</span>{/if}
                                <h3>{post.title}</h3>
                                {#if post.brief}<p>{post.brief}</p>{/if}
                                <span class="go">Read the guide <i class="ph ph-arrow-right" aria-hidden="true"></i></span>
                            </a>
                        </li>
                    {/each}
                </ul>
                <nav class="others" aria-label="Other practice areas">
                    <span>Other practice areas</span>
                    {#each data.others as other (other.id)}
                        <a href="/expertise/{other.id}">{other.label}</a>
                    {/each}
                </nav>
            </div>
        </section>
    {/if}

    <!-- The foot of every area page: write to us here, without leaving the page. -->
    <section id="ask" class="on-dark pattern" aria-labelledby="ask-heading">
        <div class="container">
            <div class="intro">
                <h2 id="ask-heading">{area.closing}</h2>
                <p>A few lines is enough. We’ll read your message and get back to you with the next step. Your first meeting with a lawyer is free if you don’t go on to retain us.</p>
                <a class="phone" href={office.phoneHref}>
                    <i class="ph ph-phone" aria-hidden="true"></i>
                    {office.phoneShort}
                </a>
                <p class="hours">{office.hoursShort}</p>
            </div>
            <div class="card">
                <ContactForm catalog={data.catalog} variant="short" area={area.id} />
            </div>
        </div>
    </section>
</div>

<style>
    .area .container { margin: 0 auto; }
    .head h2 {
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        text-wrap: balance;
    }

    /* ── Situations, on the charcoal the hero fades into ── */
    #situations {
        background-color: var(--charcoal);
        color: var(--white);
        /* the firm's line pattern in the open space below the heading, gone before the questions */
        position: relative;
        isolation: isolate;
        --pattern-opacity: 0.07;
        --pattern-fade: radial-gradient(ellipse 45% 65% at 0% 85%, #000 0%, transparent 100%);
    }
    @media (max-width: 59.99rem) {
        #situations { --pattern-fade: radial-gradient(ellipse 90% 30% at 0% 0%, #000 0%, transparent 100%); }
    }
    #situations > .container,
    #services > .container {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2rem;
    }
    @media (min-width: 60rem) {
        #situations > .container,
        #services > .container {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: clamp(3rem, 6vw, 6rem);
            align-items: start;
        }
        /* the people sit under the heading, beside the list; on narrower screens they follow it */
        #services > .container {
            grid-template-areas: "head body" "people body";
            grid-template-rows: auto 1fr;
            row-gap: 2.5rem;
        }
        #services .head { grid-area: head; }
        #services .body { grid-area: body; }
        #services .people { grid-area: people; position: sticky; top: 6rem; }
    }
    #situations h2 { color: var(--white); }
    #situations .head p {
        margin-top: 1rem;
        color: var(--accent-lightest);
        line-height: 1.6;
        max-width: 40ch;
    }
    #situations .list { border-top: 1px solid rgb(255 255 255 / 0.14); }
    #situations details { border-bottom: 1px solid rgb(255 255 255 / 0.14); }
    #situations .none {
        margin-top: 1.5rem;
        color: var(--accent-lightest);
        line-height: 1.6;
    }
    #situations .none a {
        color: var(--accent-on-dark);
        font-weight: 500;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25em;
    }
    #situations .none a:hover { color: var(--white); }
    #situations summary {
        list-style: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        min-height: 3rem;
        padding: 1.125rem 0;
        font-size: 1.125rem;
        font-weight: 500;
        color: var(--white);
    }
    #situations summary::-webkit-details-marker { display: none; }
    #situations summary:hover span { color: var(--accent-on-dark); }
    #situations summary i {
        flex: none;
        color: var(--accent-on-dark);
        font-size: 1.25rem;
        transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    #situations details[open] summary i { transform: rotate(45deg); }
    #situations details.is-closing summary i { transform: none; }
    #situations .answer {
        display: grid;
        gap: 1rem;
        padding: 0 0 1.5rem;
        max-width: 62ch;
        color: var(--accent-lightest);
        line-height: 1.6;
    }
    #situations ol {
        display: grid;
        gap: 0.5rem;
        padding-left: 1.25rem;
    }
    #situations ol li::marker { color: var(--accent-on-dark); }
    #situations strong { color: var(--white); font-weight: 500; }
    #situations .links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.75rem 1.5rem;
    }
    #situations .links a {
        color: var(--accent-on-dark);
        font-weight: 500;
        text-underline-offset: 0.25em;
    }
    #situations .links a.ask {
        color: var(--white);
        background-color: var(--accent-ink);
        border-radius: 3rem;
        padding: 0.5rem 1.25rem;
        text-decoration: none;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    #situations .links a.ask:hover { background-color: var(--accent-ink-hover); transform: translateY(-1px); }

    /* ── What we handle ── */
    #services { background-color: var(--off-white); }
    #services h2 { color: var(--charcoal); }
    #services .head p {
        margin-top: 1rem;
        color: var(--dark);
        font-size: 1.125rem;
        line-height: 1.65;
        max-width: 46ch;
    }
    #services .body {
        display: grid;
        gap: 2.5rem;
    }
    .services {
        list-style: none;
        border-top: 1px solid var(--accent-lighter);
    }
    .services li {
        display: grid;
        gap: 0.125rem;
        padding: 1rem 0 1rem 1.25rem;
        border-bottom: 1px solid var(--accent-lightest);
        position: relative;
    }
    .services li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 1.6rem;
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 50%;
        background-color: var(--accent);
    }
    .services .name {
        font-size: 1.125rem;
        font-weight: 500;
        color: var(--darkest);
    }
    .services .detail {
        color: var(--text-muted);
        line-height: 1.5;
    }
    .when {
        padding: 1.5rem 1.75rem;
        border-radius: 0.75rem;
        background-color: var(--accent-very-light);
        border: 1px solid var(--accent-lightest);
    }
    .when h3 {
        font-size: 1rem;
        font-weight: 500;
        color: var(--darkest);
        margin-bottom: 0.75rem;
    }
    .when ul {
        list-style: none;
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    .when li {
        padding: 0.375rem 0.875rem;
        border-radius: 2rem;
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        font-size: 0.9375rem;
        color: var(--charcoal);
    }

    /* ── People, inside What we handle; .more and the head layout are shared with Guides ── */
    #guides h2 { color: var(--charcoal); }
    #guides > .container > .head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem 2rem;
        margin-bottom: clamp(2rem, 4vw, 3rem);
    }
    .more {
        color: var(--accent-ink);
        font-weight: 500;
        text-underline-offset: 0.25em;
    }
    .people {
        display: grid;
        gap: 1rem;
        align-content: start;
    }
    .people h3 {
        font-size: 0.8125rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--text-muted);
    }
    .people ul {
        list-style: none;
        display: grid;
        gap: 0.75rem;
    }
    .people .more { width: max-content; }
    .person {
        display: flex;
        align-items: center;
        gap: 1.25rem;
        padding: 0.75rem 1.25rem 0.75rem 0.75rem;
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 0.75rem;
        color: inherit;
        text-decoration: none;
        transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease;
    }
    .person:hover,
    .person:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.08), 0 2px 6px rgb(27 27 27 / 0.05);
    }
    .person .photo {
        flex: none;
        width: 5.5rem;
        aspect-ratio: 4 / 5;
        border-radius: 0.5rem;
        overflow: hidden;
        background-color: var(--accent-lightest);
    }
    .person .photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 20%;
        filter: saturate(0.72) sepia(0.12);
        transition: filter 400ms ease;
    }
    .person:hover .photo img,
    .person:focus-visible .photo img { filter: none; }
    .person .who {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 0.25rem;
    }
    .person .name {
        justify-self: start;
        font: 500 1.125rem/1.3 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--darkest);
        background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 1px no-repeat;
        transition: background-size 300ms ease;
    }
    .person:hover .name,
    .person:focus-visible .name { background-size: 100% 1px; }
    .person .role { color: var(--text-muted); font-size: 0.9375rem; line-height: 1.4; }
    .person > i {
        flex: none;
        color: var(--accent-ink);
        transition: transform 200ms ease;
    }
    .person:hover > i,
    .person:focus-visible > i { transform: translateX(3px); }

    /* ── Guides ── */
    #guides { background-color: var(--off-white); }
    .guides {
        list-style: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-auto-rows: 1fr;
        gap: 1.5rem;
    }
    @media (min-width: 52rem) {
        .guides { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    .guides > li { display: flex; }
    .guide {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.625rem;
        padding: 1.75rem;
        background-color: var(--white);
        border: 1px solid var(--accent-lightest);
        border-radius: 0.75rem;
        color: inherit;
        text-decoration: none;
        transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease;
    }
    .guide:hover,
    .guide:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 14px 36px rgb(27 27 27 / 0.08);
    }
    .guide .meta { font-size: 0.875rem; color: var(--text-muted); }
    .guide h3 {
        font: 500 1.25rem/1.3 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--darkest);
        text-wrap: balance;
    }
    .guide p { color: var(--dark); line-height: 1.6; }
    .guide .go {
        margin-top: auto;
        padding-top: 0.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        color: var(--accent-ink);
        font-weight: 500;
    }
    .guide .go i { transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1); }
    .guide:hover .go i { transform: translateX(4px); }
    .others {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.5rem 1.5rem;
        margin-top: clamp(2rem, 4vw, 3rem);
        padding-top: 1.5rem;
        border-top: 1px solid var(--accent-lighter);
    }
    .others span { color: var(--text-muted); font-size: 0.9375rem; }
    .others a {
        color: var(--charcoal);
        font-weight: 500;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25em;
    }
    .others a:hover { color: var(--accent-ink); }

    /* ── The form at the foot, fading into the footer ── */
    #ask {
        background-color: var(--darkest);
        background-image: linear-gradient(to bottom, var(--charcoal) 0%, var(--charcoal) 40%, rgb(41 41 41) 75%, var(--darkest) 100%);
        color: var(--white);
        padding: var(--section-space) 0;
        scroll-margin-top: 4rem;
        /* the pattern again, in the open space below the phone number, fading before the form and the footer */
        position: relative;
        isolation: isolate;
        --pattern-opacity: 0.07;
        --pattern-fade: radial-gradient(ellipse 45% 60% at 0% 85%, #000 0%, transparent 100%);
    }
    @media (max-width: 59.99rem) {
        #ask { --pattern-fade: radial-gradient(ellipse 90% 30% at 0% 0%, #000 0%, transparent 100%); }
    }
    #ask > .container {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
        align-items: start;
    }
    @media (min-width: 60rem) {
        #ask > .container {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: clamp(3rem, 6vw, 6rem);
        }
    }
    #ask h2 {
        font: 400 clamp(2rem, 4vw, 3rem)/1.15 var(--font-serif);
        color: var(--white);
        text-wrap: balance;
    }
    #ask .intro p {
        margin-top: 1rem;
        color: var(--accent-lightest);
        line-height: 1.6;
        max-width: 42ch;
    }
    #ask .phone {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        margin-top: 2rem;
        color: var(--white);
        font: 400 clamp(1.75rem, 2.5vw, 2.125rem)/1.2 var(--font-serif);
        letter-spacing: -0.02em;
        text-decoration: none;
    }
    #ask .phone i { color: var(--accent-on-dark); font-size: 0.8em; }
    #ask .phone:hover { color: var(--accent-on-dark); }
    #ask .hours { margin-top: 0.375rem; font-size: 0.9375rem; }
    #ask .card {
        background-color: var(--white);
        color: var(--darkest);
        border: 0;
        border-radius: 1rem;
        padding: clamp(1.5rem, 3vw, 2.5rem);
        box-shadow: 0 24px 48px rgb(0 0 0 / 0.22);
    }
    #ask .card:hover { box-shadow: 0 24px 48px rgb(0 0 0 / 0.22); }

    @media (prefers-reduced-motion: reduce) {
        #situations summary i, .person, .person .photo img, .person .name, .person > i, .guide, .guide .go i, #situations .links a.ask { transition: none; }
        .guide:hover, .guide:focus-visible, .person:hover, .person:focus-visible, .person:hover > i, .person:focus-visible > i, #situations .links a.ask:hover { transform: none; }
        .guide:hover .go i { transform: none; }
    }
</style>
