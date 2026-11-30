<script>
    import { tick } from "svelte";

    /*
     * A themed dropdown: the site's own list in place of the browser's, so it looks the same
     * everywhere. Built on the WAI-ARIA "select-only combobox" pattern:
     *   - the trigger is a button (aria-haspopup="listbox", aria-expanded);
     *   - the list is role="listbox" with role="option" items and aria-activedescendant;
     *   - keyboard: Up/Down, Home/End, PageUp/PageDown, Enter (and Space without search) choose,
     *     Escape closes and returns to the trigger, Tab closes; letters jump to a match;
     *   - with `searchable`, a search box at the top filters the list (role="combobox").
     *
     * items: [{ value, label, meta?, divider?, rank? }]: `meta` shows muted on the right (e.g. "+1");
     * `divider` draws a rule after the item (e.g. after the pinned countries); `rank` (default 1)
     * lifts an item to the top of search results when lower.
     * variant: "field" draws the boxed input look; "bare" leaves the box to the parent (the
     * phone field), with the trigger's content from the `trigger` snippet.
     */
    let {
        id,
        items = [],
        value = $bindable(''),
        placeholder = 'Select an option',
        searchable = false,
        searchPlaceholder = 'Search',
        listLabel = 'Options',
        label = undefined,
        labelledby = undefined,
        describedby = undefined,
        invalid = false,
        variant = 'field',
        trigger = undefined,
        onchange = undefined,
        onblur = undefined
    } = $props();

    const uid = $props.id();
    const listId = `${uid}-list`;
    const optId = (i) => `${uid}-opt-${i}`;

    let open = $state(false);
    let up = $state(false);
    let query = $state('');
    let active = $state(-1);
    let root = $state(), button = $state(), listEl = $state(), searchEl = $state();

    let selected = $derived(items.find(i => i.value === value));

    const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
    let shown = $derived.by(() => {
        const q = norm(query).replace(/^\+/, '').trim();
        if (!searchable || !q) return items;
        // matches keep their order, except items with a lower `rank` come first
        // (the phone list ranks each calling code's main country: "44" puts the UK before Guernsey)
        return items
            .filter(i =>
                norm(i.label).includes(q) ||
                norm(i.value) === q ||
                norm(i.meta).replace(/^\+/, '').startsWith(q))
            .map((item, order) => ({ item, order }))
            .sort((a, b) => (a.item.rank ?? 1) - (b.item.rank ?? 1) || a.order - b.order)
            .map(({ item }) => item);
    });

    const scrollActive = async () => {
        await tick();
        const el = listEl && document.getElementById(optId(active));
        el?.scrollIntoView({ block: 'nearest' });
    };
    const move = (to) => {
        if (!shown.length) return;
        active = Math.max(0, Math.min(shown.length - 1, to));
        scrollActive();
    };

    async function openList() {
        if (open) return;
        // open upwards when there isn't room below and there is more above
        const r = button.getBoundingClientRect();
        const below = window.innerHeight - r.bottom;
        up = below < 320 && r.top > below;
        query = '';
        active = Math.max(0, items.findIndex(i => i.value === value));
        open = true;
        await tick();
        (searchable ? searchEl : listEl)?.focus();
        scrollActive();
    }
    function close(refocus = true) {
        if (!open) return;
        open = false;
        query = '';
        if (refocus) button?.focus();
    }
    function choose(item) {
        if (!item) return;
        const changed = item.value !== value;
        value = item.value;
        close();
        if (changed) onchange?.(item.value);
    }

    let typed = '', typedAt = 0;
    function onListKeydown(e) {
        switch (e.key) {
            case 'ArrowDown': e.preventDefault(); move(active + 1); break;
            case 'ArrowUp': e.preventDefault(); move(active - 1); break;
            case 'PageDown': e.preventDefault(); move(active + 8); break;
            case 'PageUp': e.preventDefault(); move(active - 8); break;
            case 'Home': if (!searchable) { e.preventDefault(); move(0); } break;
            case 'End': if (!searchable) { e.preventDefault(); move(shown.length - 1); } break;
            case 'Enter': e.preventDefault(); choose(shown[active]); break;
            case ' ': if (!searchable) { e.preventDefault(); choose(shown[active]); } break;
            case 'Escape': e.preventDefault(); close(); break;
            case 'Tab': close(false); break;
            default:
                // type-ahead: letters jump to the first option that starts with them
                if (!searchable && e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey) {
                    const now = Date.now();
                    typed = (now - typedAt > 700 ? '' : typed) + e.key.toLowerCase();
                    typedAt = now;
                    const i = shown.findIndex(o => norm(o.label).startsWith(typed));
                    if (i >= 0) move(i);
                }
        }
    }
    function onButtonKeydown(e) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
            e.preventDefault();
            openList();
        }
    }
    /* Leaving the whole control closes it and counts as the field's blur. */
    function onFocusout(e) {
        if (root?.contains(e.relatedTarget)) return;
        close(false);
        onblur?.(e);
    }

    // A click anywhere outside closes the list.
    $effect(() => {
        if (!open) return;
        const away = (e) => { if (!root?.contains(e.target)) close(false); };
        document.addEventListener('pointerdown', away);
        return () => document.removeEventListener('pointerdown', away);
    });
</script>

<div class={['listbox', variant, open && 'open', invalid && 'invalid']} bind:this={root} onfocusout={onFocusout}>
    <button bind:this={button} type="button" {id} class="trigger" class:placeholder={!selected}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-label={label} aria-labelledby={labelledby} aria-describedby={describedby}
        aria-invalid={invalid ? 'true' : undefined}
        onclick={() => (open ? close() : openList())} onkeydown={onButtonKeydown}>
        {#if trigger}
            {@render trigger(selected)}
        {:else}
            <span class="text">{selected?.label ?? placeholder}</span>
            <i class="ph ph-caret-down caret" aria-hidden="true"></i>
        {/if}
    </button>

    {#if open}
        <div class={['panel', up && 'up']}>
            {#if searchable}
                <div class="search">
                    <i class="ph ph-magnifying-glass" aria-hidden="true"></i>
                    <input bind:this={searchEl} type="text" role="combobox" autocomplete="off" spellcheck="false"
                        aria-label={searchPlaceholder} placeholder={searchPlaceholder}
                        aria-autocomplete="list" aria-expanded="true" aria-controls={listId}
                        aria-activedescendant={shown[active] ? optId(active) : undefined}
                        bind:value={query} oninput={() => { active = 0; scrollActive(); }}
                        onkeydown={onListKeydown} />
                </div>
            {/if}
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <ul bind:this={listEl} id={listId} role="listbox" tabindex="-1" aria-label={listLabel}
                aria-activedescendant={!searchable && shown[active] ? optId(active) : undefined}
                onkeydown={searchable ? undefined : onListKeydown}>
                {#each shown as item, i (item.value)}
                    <!-- Options are chosen by click here and by keyboard on the list or search box. -->
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <li id={optId(i)} role="option" aria-selected={item.value === value}
                        class:active={i === active} class:divider={item.divider && !query}
                        onmousedown={(e) => e.preventDefault()} onmousemove={() => (active = i)}
                        onclick={() => choose(item)}>
                        <span class="label">{item.label}</span>
                        {#if item.meta}<span class="meta">{item.meta}</span>{/if}
                        <i class={['ph ph-check', 'check', item.value !== value && 'hidden']} aria-hidden="true"></i>
                    </li>
                {:else}
                    <li class="empty" role="option" aria-selected="false" aria-disabled="true">No matches for “{query.trim()}”</li>
                {/each}
            </ul>
        </div>
    {/if}
</div>

<style>
    .listbox {
        position: relative;
        width: 100%;
    }

    /* ── The trigger ── */
    .trigger {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        cursor: pointer;
        font: 400 1rem var(--font-default);
        color: var(--darkest);
        text-align: left;
    }
    /* "field": the boxed input look, the same as the text inputs */
    .field > .trigger {
        background-color: var(--off-white);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.25rem;
        padding: 0.75rem 1rem;
        transition: border-color 150ms ease;
    }
    .field > .trigger:hover { border-color: var(--accent); }
    .field > .trigger:focus-visible {
        outline: 2px solid var(--focus);
        outline-offset: 2px;
        border-color: var(--accent-darker);
    }
    .field.open > .trigger { border-color: var(--accent-darker); }
    .field.invalid > .trigger { border-color: var(--error); }
    .field > .trigger.placeholder { color: var(--text-muted); }
    .trigger > .text {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .trigger > .caret {
        flex: none;
        color: var(--accent-darker);
        transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .open > .trigger > .caret,
    .open > .trigger :global(.caret) { transform: rotate(180deg); }
    /* "bare": the parent draws the box (the phone field) */
    .bare > .trigger {
        background: none;
        border: 0;
        padding: 0;
        height: 100%;
    }
    .bare > .trigger:focus { outline: none; }

    /* ── The list ── */
    .panel {
        position: absolute;
        z-index: 50;
        top: calc(100% + 0.375rem);
        left: 0;
        min-width: 100%;
        background-color: var(--white);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.5rem;
        box-shadow: 0 18px 40px rgb(27 27 27 / 0.14), 0 2px 6px rgb(27 27 27 / 0.06);
        overflow: hidden;
        animation: panel-in 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .panel.up {
        top: auto;
        bottom: calc(100% + 0.375rem);
        animation-name: panel-in-up;
    }
    @keyframes panel-in { from { opacity: 0; transform: translateY(-4px); } }
    @keyframes panel-in-up { from { opacity: 0; transform: translateY(4px); } }

    .search {
        position: relative;
        border-bottom: 1px solid var(--accent-lightest);
    }
    .search > i {
        position: absolute;
        left: 0.875rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--accent-ink);
        pointer-events: none;
    }
    .search > input {
        width: 100%;
        border: 0;
        background-color: var(--accent-very-light);
        color: var(--darkest);
        font: 400 1rem var(--font-default);   /* 1rem keeps iOS from zooming in */
        padding: 0.75rem 1rem 0.75rem 2.5rem;
    }
    .search > input::placeholder { color: var(--text-muted); }
    .search > input:focus { outline: none; }

    ul {
        list-style: none;
        max-height: min(18rem, 50svh);
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0.375rem;
    }
    ul:focus { outline: none; }
    li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.625rem 0.75rem;
        border-radius: 0.375rem;
        cursor: pointer;
        color: var(--darkest);
        line-height: 1.35;
    }
    li > .label { flex: 1; min-width: 0; }
    li > .meta {
        color: var(--text-muted);
        font-size: 0.9375rem;
        font-variant-numeric: tabular-nums;
    }
    li > .check {
        flex: none;
        color: var(--accent-ink);
        font-size: 1rem;
    }
    li > .check.hidden { visibility: hidden; }
    /* the keyboard or pointer's place in the list */
    li.active { background-color: var(--accent-lightest); }
    li[aria-selected="true"] {
        color: var(--accent-ink-hover);
        font-weight: 600;
    }
    li.divider {
        margin-bottom: 0.375rem;
        position: relative;
    }
    li.divider::after {
        content: "";
        position: absolute;
        left: 0.75rem;
        right: 0.75rem;
        bottom: -0.25rem;
        border-bottom: 1px solid var(--accent-lightest);
    }
    li.empty {
        cursor: default;
        color: var(--text-muted);
    }

    @media (prefers-reduced-motion: reduce) {
        .panel { animation: none; }
        .trigger > .caret { transition: none; }
        .field > .trigger { transition: none; }
    }
</style>
