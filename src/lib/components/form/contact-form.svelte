<script>
    import { tick } from "svelte";
    import Field from "./field.svelte";
    import { office } from "#lib/office.js";

    /*
     * The one contact form. `full` on /contact; `short` (name, email, message) in the closing
     * section of area pages, bios and the questionnaire result. It arrives knowing why the
     * visitor came (area, situation, article, who it is for) and sends that to the firm as
     * separate fields, so the visitor's message stays in their own words. Every message goes
     * to the firm's one shared inbox, so the form never names a lawyer as its recipient.
     *
     * `catalog` is plain data from #lib/server/contact-catalog.js (loaded by the page).
     */
    let {
        catalog = { areas: [], situations: [], posts: [] },
        variant = 'full',
        area = '',
        situation = '',
        from = '',
        forWho = '',
        urgent = false
    } = $props();

    const CATEGORIES = [
        { value: 'litigation', label: 'Civil Litigation' },
        { value: 'corporate', label: 'Corporate & Commercial' },
        { value: 'real-estate', label: 'Real Estate' },
        { value: 'wills', label: 'Wills & Estates' },
        { value: 'other', label: "Not sure, or something else" }
    ];
    /* The form's category values, keyed by practice-area slug. */
    const CATEGORY_FOR_AREA = {
        'civil-litigation': 'litigation',
        'corporate-commercial': 'corporate',
        'real-estate': 'real-estate',
        'wills-estate': 'wills'
    };
    const AREA_FOR_CATEGORY = Object.fromEntries(Object.entries(CATEGORY_FOR_AREA).map(([a, c]) => [c, a]));
    const FOR_LABELS = { me: 'For you', family: 'For someone in your family', business: 'For your business' };
    /* Reading for a visitor who hasn't named an area. */
    const GENERAL_READING = ['what-to-expect-in-your-initial-consultation', 'understanding-legal-fees-and-disbursements'];

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const FIELD_ORDER = ['first_name', 'last_name', 'email', 'phone', 'category', 'message'];
    const FIELD_IDS = { first_name: 'first-name', last_name: 'last-name', email: 'email', phone: 'phone', category: 'category', message: 'message' };

    const short = variant === 'short';

    /* Context from the props, kept only when it names something real, so a stale link can't mislead. */
    const findSituation = (id) => catalog.situations.find(s => s.id === id);
    const findPost = (slug) => catalog.posts.find(p => p.slug === slug);

    // The context is read once, as the form opens; afterwards it belongs to the visitor.
    // svelte-ignore state_referenced_locally
    let context = $state({
        situation: findSituation(situation) ? situation : '',
        from: findPost(from) ? from : '',
        forWho: FOR_LABELS[forWho] ? forWho : ''
    });

    // svelte-ignore state_referenced_locally
    const startingCategory = CATEGORY_FOR_AREA[area] ?? CATEGORY_FOR_AREA[findSituation(situation)?.area] ?? '';

    let formData = $state({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        category: startingCategory,
        message: '',
        // svelte-ignore state_referenced_locally
        urgent: !!urgent
    });
    /* The phone number's country: Canada unless the visitor picks another (it stays as chosen on "send another"). */
    let phoneCountry = $state('CA');
    let phoneField = $state();
    const countryName = (code) => {
        try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code; } catch { return code; }
    };

    let errors = $state({});
    let touched = $state({});
    let attempted = $state(false);
    /** 'idle' | 'submitting' | 'success' | 'error' */
    let status = $state('idle');
    let autoReplySent = $state(false);
    let resultEl = $state();

    let areaId = $derived(AREA_FOR_CATEGORY[formData.category] ?? '');
    let areaInfo = $derived(catalog.areas.find(a => a.id === areaId));
    let situationInfo = $derived(findSituation(context.situation));
    let postInfo = $derived(findPost(context.from));

    /* The line above the form that shows what it already knows. */
    let contextItems = $derived([
        areaInfo && `About ${areaInfo.label}`,
        situationInfo && `“${situationInfo.question}”`,
        postInfo && `After reading “${postInfo.title}”`,
        FOR_LABELS[context.forWho]
    ].filter(Boolean));
    let canClear = $derived(!!(context.situation || context.from || context.forWho));

    const clearContext = () => {
        context = { situation: '', from: '', forWho: '' };
    };

    /* The short form's way to the full one, carrying the same context. */
    let fullFormHref = $derived.by(() => {
        const q = new URLSearchParams();
        if (areaId) q.set('area', areaId);
        if (context.situation) q.set('situation', context.situation);
        if (context.from) q.set('from', context.from);
        if (context.forWho) q.set('for', context.forWho);
        if (formData.urgent) q.set('urgent', '1');
        const s = q.toString();
        return s ? `/contact?${s}` : '/contact';
    });

    const checkField = (key) => {
        const value = (formData[key] ?? '').trim();
        switch (key) {
            case 'first_name':
                return value ? '' : 'Enter your first name.';
            case 'last_name':
                return value ? '' : 'Enter your last name.';
            case 'email':
                if (!value) return 'Enter your email address so we can reply.';
                return EMAIL_PATTERN.test(value) ? '' : 'That email address looks incomplete. Check it has an @ and a domain, like name@example.com.';
            case 'phone': {
                if (!value) return '';
                // checked against the selected country's numbering plan (phone-input.svelte)
                const ok = phoneField?.phone()?.possible() ?? true;
                return ok ? '' : `That number doesn’t look complete for ${countryName(phoneCountry)}. Check it, choose the right country, or leave this blank.`;
            }
            case 'message':
                return value ? '' : 'Tell us briefly what is going on.';
        }
        return '';
    };

    const validateAll = () => {
        const next = {};
        FIELD_ORDER.forEach(key => {
            const message = checkField(key);
            if (message) next[key] = message;
        });
        errors = next;
        return next;
    };

    /* Validate a field once the visitor leaves it; re-check live after that so errors clear as they type. */
    const onBlur = (key) => () => {
        touched[key] = true;
        errors[key] = checkField(key);
    };
    const onInput = (key) => () => {
        if (touched[key] || attempted) errors[key] = checkField(key);
    };

    let errorCount = $derived(Object.values(errors).filter(Boolean).length);

    const submitInquiry = async (event) => {
        event.preventDefault();
        attempted = true;

        const found = validateAll();
        const firstInvalid = FIELD_ORDER.find(key => found[key]);
        if (firstInvalid) {
            await tick();
            document.getElementById(FIELD_IDS[firstInvalid])?.focus();
            return;
        }

        status = 'submitting';
        try {
            const resp = await fetch('/inquire', {
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({
                    ...formData,
                    first_name: formData.first_name.trim(),
                    last_name: formData.last_name.trim(),
                    email: formData.email.trim(),
                    // the number in international format, so the firm sees its country ("+44 20 …")
                    phone: phoneField?.phone()?.international() ?? formData.phone,
                    situation: context.situation,
                    from: context.from,
                    for: context.forWho
                })
            });
            const result = await resp.json().catch(() => ({}));
            status = resp.ok && result.ok ? 'success' : 'error';
            autoReplySent = !!result.autoReply;
        }
        catch {
            status = 'error';
        }

        await tick();
        resultEl?.focus();
    };

    const startOver = async () => {
        Object.keys(formData).forEach(key => formData[key] = key === 'urgent' ? false : (key === 'category' ? formData.category : ''));
        errors = {};
        touched = {};
        attempted = false;
        status = 'idle';
        await tick();
        document.getElementById('first-name')?.focus();
    };

    /* After sending: two guides to read meanwhile. */
    let reading = $derived.by(() => {
        const inArea = areaId ? catalog.posts.filter(p => p.categorySlug === areaId && p.slug !== context.from) : [];
        const picks = inArea.length ? inArea : GENERAL_READING.map(findPost).filter(Boolean);
        return picks.slice(0, 2);
    });
</script>

<div class={['contact-form', short && 'short']}>
    {#if status === 'success'}
        <div class="result success" tabindex="-1" bind:this={resultEl} role="status">
            <i class="ph ph-check-circle" aria-hidden="true"></i>
            <h2>Thank you, {formData.first_name.trim()}. Your message is with our team.</h2>
            <p>
                A member of our team will be in touch shortly at <strong>{formData.email.trim()}</strong>.
                {autoReplySent ? 'We’ve also sent a confirmation to that address.' : ''}
            </p>
            <p>
                If your matter can’t wait, call us at
                <a href={office.phoneHref} class="nowrap">{office.phoneShort}</a>, {office.hoursShort}.
            </p>
            {#if reading.length}
                <div class="reading">
                    <h3>While you wait</h3>
                    <ul>
                        {#each reading as post}
                            <li><a href={post.link}>{post.title}</a></li>
                        {/each}
                    </ul>
                </div>
            {/if}
            <button type="button" class="text-button" onclick={startOver}>Send another message</button>
        </div>
    {:else}
        <form novalidate onsubmit={submitInquiry}>
            {#if contextItems.length}
                <div class="context" aria-label="What your message is about">
                    <p>
                        {#each contextItems as item, i}{#if i}<span class="dot" aria-hidden="true">·</span>{/if}<span>{item}</span>{/each}
                    </p>
                    {#if canClear}
                        <button type="button" class="text-button small" onclick={clearContext}>Change</button>
                    {/if}
                </div>
            {/if}

            {#if attempted && errorCount > 0}
                <div class="summary" role="alert">
                    <i class="ph ph-warning-circle" aria-hidden="true"></i>
                    <span>{errorCount === 1 ? 'One field needs' : `${errorCount} fields need`} attention before we can send your message.</span>
                </div>
            {/if}

            <div class="row">
                <Field name="first-name" label="First name" required autocomplete="given-name"
                    bind:value={formData.first_name} error={errors.first_name}
                    onblur={onBlur('first_name')} oninput={onInput('first_name')} />
                <Field name="last-name" label="Last name" required autocomplete="family-name"
                    bind:value={formData.last_name} error={errors.last_name}
                    onblur={onBlur('last_name')} oninput={onInput('last_name')} />
            </div>

            {#if short}
                <Field name="email" label="Email address" required type="email" autocomplete="email" max={120}
                    bind:value={formData.email} error={errors.email}
                    onblur={onBlur('email')} oninput={onInput('email')} />
            {:else}
                <div class="row">
                    <Field name="email" label="Email address" required type="email" autocomplete="email" max={120}
                        bind:value={formData.email} error={errors.email}
                        onblur={onBlur('email')} oninput={onInput('email')} />
                    <Field bind:this={phoneField} name="phone" label="Phone number" type="phone"
                        bind:value={formData.phone} bind:country={phoneCountry} error={errors.phone}
                        onblur={onBlur('phone')} oninput={onInput('phone')} />
                </div>

                <Field name="category" label="What's it about?" type="select"
                    hint="If you're not sure, leave this and tell us in your message."
                    placeholder="Choose an area of law"
                    items={CATEGORIES}
                    bind:value={formData.category} error={errors.category}
                    onblur={onBlur('category')} oninput={onInput('category')} />
            {/if}

            <Field name="message" label="Your message" type="textarea" required
                hint="A few sentences is plenty. Don't include confidential details yet."
                bind:value={formData.message} error={errors.message}
                onblur={onBlur('message')} oninput={onInput('message')} />

            <label class="urgent">
                <input type="checkbox" bind:checked={formData.urgent} />
                <span>
                    <strong>I have a court date or filing deadline</strong>
                    <small>We'll flag your message so the right person sees it first.</small>
                </span>
            </label>

            <div class="confidential">
                <i class="ph ph-lock" aria-hidden="true"></i>
                <p>Your information is confidential. We will never share your information without your consent.</p>
            </div>

            {#if status === 'error'}
                <div class="result error" tabindex="-1" bind:this={resultEl} role="alert">
                    <i class="ph ph-warning" aria-hidden="true"></i>
                    <div>
                        <strong>Your message didn't send.</strong>
                        <p>
                            Nothing you typed has been lost. Try sending again, or call us at
                            <a href={office.phoneHref}>{office.phoneShort}</a> or email
                            <a href={office.emailHref}>{office.email}</a>.
                        </p>
                    </div>
                </div>
            {/if}

            <div class="submit-row">
                <button type="submit" class="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
                    {#if status === 'submitting'}
                        <span class="spinner" aria-hidden="true"></span>
                        Sending…
                    {:else if status === 'error'}
                        Try again
                    {:else}
                        Send message
                    {/if}
                </button>
                {#if short}
                    <a class="full-form" href={fullFormHref}>Prefer the full form?</a>
                {/if}
            </div>
        </form>
    {/if}
</div>

<style>
    form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    .row {
        display: flex;
        align-items: flex-start;
        flex-direction: column;
        gap: 1.5rem;
    }
    @media (min-width: 40rem) {
        .row { flex-direction: row; }
    }

    .context {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.25rem 1rem;
        padding: 0.75rem 1rem;
        border-radius: 0.5rem;
        background-color: var(--accent-very-light);
        border: 1px solid var(--accent-lightest);
        color: var(--charcoal);
        font-size: 0.9375rem;
        line-height: 1.5;
    }
    .context .dot { color: var(--accent); margin-inline: 0.5em; }

    .summary {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        border-radius: 0.25rem;
        background-color: var(--error-bg);
        color: var(--error);
        font-weight: 500;
    }
    .summary > i { font-size: 1.25rem; }

    .urgent {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        cursor: pointer;
        padding: 0.875rem 1rem;
        border: 1px solid var(--accent-lightest);
        border-radius: 0.5rem;
        background-color: var(--accent-very-light);
    }
    .urgent:hover { border-color: var(--accent-lighter); }
    .urgent > input {
        accent-color: var(--accent-ink);
        width: 1.25rem;
        height: 1.25rem;
        margin-top: 0.125rem;
        flex-shrink: 0;
    }
    .urgent > span {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
    }
    .urgent strong { font-weight: 500; color: var(--darkest); }
    .urgent small { font-size: 0.875rem; color: var(--text-muted); }

    .confidential {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        color: var(--dark);
    }
    .confidential > i {
        color: var(--accent-ink);
        font-size: 1.375rem;
    }
    .confidential > p {
        font-size: 0.9375rem;
        line-height: 1.5;
    }

    .submit-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem 1.5rem;
    }
    .submit {
        background-color: var(--accent-ink);
        border: none;
        border-radius: 3rem;
        color: var(--white);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        font: 500 1rem var(--font-default);
        min-width: 12rem;
        min-height: 3.25rem;
        padding: 0.875rem 2rem;
        transition: background-color 150ms ease, transform 150ms ease;
    }
    .submit:hover { background-color: var(--accent-ink-hover); transform: translateY(-1px); }
    .submit:active { transform: translateY(1px); }
    .submit:disabled {
        cursor: progress;
        background-color: var(--accent-ink-hover);
        transform: none;
    }
    @media (max-width: 39.99rem) {
        .submit { flex: 1 1 100%; }
    }
    .full-form {
        color: var(--accent-ink);
        font-weight: 500;
        text-underline-offset: 0.2em;
    }
    .spinner {
        width: 1rem;
        height: 1rem;
        border: 2px solid rgb(255 255 255 / 0.35);
        border-top-color: var(--white);
        border-radius: 50%;
        animation: spin 800ms linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .result { outline: none; }
    .result.success {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .result.success > i {
        color: var(--accent-ink);
        font-size: 2.5rem;
    }
    .result.success h2 {
        font: 400 clamp(1.5rem, 3vw, 2rem)/1.2 var(--font-serif);
        letter-spacing: -0.02em;
        color: var(--darkest);
        text-wrap: balance;
    }
    .result.success p { max-width: 60ch; color: var(--dark); line-height: 1.6; }
    .result.success strong { color: var(--darkest); font-weight: 500; }
    .result a {
        color: var(--accent-ink);
        font-weight: 500;
        text-underline-offset: 0.2em;
    }
    .reading {
        margin-top: 0.5rem;
        padding-top: 1.25rem;
        border-top: 1px solid var(--accent-lightest);
        display: grid;
        gap: 0.625rem;
    }
    .reading h3 {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--text-muted);
    }
    .reading ul {
        list-style: none;
        display: grid;
        gap: 0.5rem;
    }
    .text-button {
        align-self: flex-start;
        background: none;
        border: 0;
        color: var(--accent-ink);
        cursor: pointer;
        font: 500 1rem var(--font-default);
        text-decoration: underline;
        text-underline-offset: 0.2em;
        padding: 0.5rem 0;
    }
    .text-button.small {
        font-size: 0.875rem;
        padding: 0;
    }
    .result.error {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 1rem 1.25rem;
        border-radius: 0.5rem;
        background-color: var(--error-bg);
        color: var(--darkest);
    }
    .result.error > i { color: var(--error); font-size: 1.5rem; }
    .result.error strong { color: var(--error); }
    .result.error p { margin-top: 0.25rem; }
    .nowrap { white-space: nowrap; }

    @media (prefers-reduced-motion: reduce) {
        .submit { transition: none; }
        .submit:hover, .submit:active { transform: none; }
        .spinner { animation-duration: 2400ms; }
    }
</style>
