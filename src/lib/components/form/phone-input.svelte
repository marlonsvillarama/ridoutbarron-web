<script>
    import { onMount, tick } from "svelte";
    import Listbox from "./listbox.svelte";

    /*
     * A phone number with its country, in one field box: a native country select (shown compactly
     * as "CA +1") and a tel input that formats the number as the visitor types, in that country's
     * own pattern. Formatting comes from libphonenumber-js, loaded only when this field is on the
     * page, so forms without a phone number don't carry it.
     *
     * `value` is the national number as displayed ("(403) 555-0123"); `country` the ISO code.
     * Use `international()` (exported below) for what to send: "+1 403 555 0123".
     */
    let {
        id = 'phone',
        value = $bindable(''),
        country = $bindable('CA'),
        invalid = false,
        describedby = undefined,
        onblur = undefined,
        oninput = undefined
    } = $props();

    /* Pinned to the top of the list; everything else follows alphabetically. */
    const PINNED = ['CA', 'US'];
    const MAX_DIGITS = 15;   // the longest number E.164 allows

    let lib = $state(null);          // libphonenumber-js, once loaded
    let examples = $state(null);     // one example number per country, for the placeholder
    let countries = $state([{ code: 'CA', name: 'Canada', dial: '1' }]);
    let inputEl = $state();

    const regionName = (() => {
        try {
            const names = new Intl.DisplayNames(['en'], { type: 'region' });
            return (code) => names.of(code) ?? code;
        } catch {
            return (code) => code;
        }
    })();

    onMount(async () => {
        const [mod, ex, meta] = await Promise.all([
            import('libphonenumber-js'),
            import('libphonenumber-js/mobile/examples'),
            import('libphonenumber-js/min/metadata')
        ]);
        lib = mod;
        examples = ex.default;
        // each calling code's main country (the first listed for it: GB for +44, US for +1, RU for +7)
        const mainFor = Object.fromEntries(Object.entries(meta.default.country_calling_codes).map(([dial, codes]) => [dial, codes[0]]));
        const all = mod.getCountries().map(code => {
            const dial = mod.getCountryCallingCode(code);
            return { code, name: regionName(code), dial, main: mainFor[dial] === code };
        });
        const pinned = PINNED.map(code => all.find(c => c.code === code)).filter(Boolean);
        const rest = all.filter(c => !PINNED.includes(c.code)).sort((a, b) => a.name.localeCompare(b.name, 'en'));
        countries = [...pinned, ...rest];
        // a value typed before the library arrived gets formatted now
        if (value) value = format(digitsOf(value));
    });

    let current = $derived(countries.find(c => c.code === country) ?? { code: country, name: regionName(country), dial: '' });

    /* The themed list's items: the country's name, its code on the right, a rule after the pinned two. */
    let countryItems = $derived(countries.map((c, i) => ({
        value: c.code,
        label: c.name,
        meta: `+${c.dial}`,
        divider: countries.length > PINNED.length && i === PINNED.length - 1,
        // searching a code ("44") lists its main country first; Canada leads "+1" for this firm
        rank: c.code === 'CA' ? -1 : c.main ? 0 : 1
    })));

    /* The placeholder shows a real example in the selected country's format. */
    let placeholder = $derived.by(() => {
        if (!lib || !examples) return '';
        try { return lib.getExampleNumber(country, examples)?.formatNational() ?? ''; } catch { return ''; }
    });

    const digitsOf = (s = '') => s.replace(/\D/g, '').slice(0, MAX_DIGITS);

    /* The national digits, formatted as the visitor types. */
    const format = (digits) => {
        if (!lib || !digits) return digits;
        const typed = new lib.AsYouType(country).input(digits);
        if (typed !== digits) return typed;
        // Countries with a trunk prefix ("0" in the UK and Australia) only format as-you-type with it.
        // Once the number is complete without it (typed, or pasted as "+44 …"), format it in full,
        // which adds the prefix: "2079460018" becomes "020 7946 0018".
        const parsed = lib.parsePhoneNumberFromString(digits, country);
        return parsed?.isPossible() ? parsed.formatNational() : typed;
    };

    /** What the form sends: the number in international format, so the firm sees the country. */
    export function international() {
        const digits = digitsOf(value);
        if (!digits) return '';
        const parsed = lib?.parsePhoneNumberFromString(digits, country);
        return parsed ? parsed.formatInternational() : `+${current.dial} ${value}`.trim();
    }

    /** Whether the number could be real for the selected country (empty counts as fine: the field is optional). */
    export function possible() {
        const digits = digitsOf(value);
        if (!digits) return true;
        if (!lib) return digits.length >= 7;
        return lib.isPossiblePhoneNumber(digits, country);
    }

    /* Keep the caret after the same number of digits once the text is re-formatted. */
    const placeCaret = async (digitsBefore, atEnd = false) => {
        await tick();
        if (!inputEl || document.activeElement !== inputEl) return;
        // typing at the end stays at the end, even when formatting adds a prefix ("0") in front
        if (atEnd) { inputEl.setSelectionRange(value.length, value.length); return; }
        let pos = 0, seen = 0;
        while (pos < value.length && seen < digitsBefore) {
            if (/\d/.test(value[pos])) seen++;
            pos++;
        }
        inputEl.setSelectionRange(pos, pos);
    };

    const handleInput = (event) => {
        const el = event.currentTarget;
        let raw = el.value;
        const caret = el.selectionStart ?? raw.length;
        const atEnd = caret >= raw.length;
        let digitsBefore = digitsOf(raw.slice(0, caret)).length;

        // A pasted or typed international number ("+44 20 …") picks its country from the code.
        if (lib && raw.trim().startsWith('+')) {
            const typer = new lib.AsYouType();
            typer.input('+' + digitsOf(raw));
            const found = typer.getCountry();
            if (found) {
                const national = typer.getNationalNumber();
                digitsBefore = Math.max(0, digitsBefore - (digitsOf(raw).length - national.length));
                country = found;
                raw = national;
            }
        }

        let digits = digitsOf(raw);
        // Backspace over a bracket, space or dash removes the digit before it, not just the symbol
        // (which the formatter would otherwise put straight back).
        if (event.inputType === 'deleteContentBackward' && digits === digitsOf(value) && digitsBefore > 0) {
            digits = digits.slice(0, digitsBefore - 1) + digits.slice(digitsBefore);
            digitsBefore -= 1;
        }

        value = format(digits);
        el.value = value;
        placeCaret(digitsBefore, atEnd);
        oninput?.(event);
    };

    const handleCountry = () => {
        value = format(digitsOf(value));
        oninput?.();
        inputEl?.focus();
    };
</script>

<div class="phone" class:invalid>
    <!-- The country, in the site's own list (listbox.svelte) with a search box for the 245 countries. -->
    <div class="country">
        <Listbox variant="bare" searchable items={countryItems} bind:value={country}
            label="Country for the phone number: {current.name} +{current.dial}"
            listLabel="Countries" searchPlaceholder="Search countries or codes"
            onchange={handleCountry}>
            {#snippet trigger()}
                <span class="shown">
                    {current.code} {current.dial ? `+${current.dial}` : ''}
                    <i class="ph ph-caret-down caret" aria-hidden="true"></i>
                </span>
            {/snippet}
        </Listbox>
    </div>
    <input bind:this={inputEl} {id} name={id} type="tel" inputmode="tel" autocomplete="tel-national"
        {placeholder} value={value}
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedby}
        oninput={handleInput} {onblur} />
</div>

<style>
    /* One field box, the same look as the other inputs: the country on the left, the number beside it. */
    .phone {
        display: flex;
        align-items: stretch;
        width: 100%;
        background-color: var(--off-white);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.25rem;
        transition: border-color 150ms ease;
    }
    .phone:hover { border-color: var(--accent); }
    .phone:focus-within {
        outline: 2px solid var(--focus);
        outline-offset: 2px;
        border-color: var(--accent-darker);
    }
    .phone.invalid { border-color: var(--error); }

    .country {
        position: relative;
        flex: none;
        display: flex;
        align-items: stretch;
        border-right: 1px solid var(--accent-lighter);
    }
    /* the list opens a comfortable width, whatever the compact trigger's size */
    .country :global(.panel) {
        min-width: min(20rem, calc(100vw - 3rem));
    }
    .shown {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0 0.75rem 0 1rem;
        font: 500 1rem var(--font-default);
        color: var(--darkest);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
    }
    .shown > i {
        font-size: 0.875rem;
        color: var(--accent-ink);
        transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .country:hover .shown { color: var(--accent-ink); }

    .phone > input {
        flex: 1;
        min-width: 0;
        background: transparent;
        border: 0;
        color: var(--darkest);
        font: 400 1rem var(--font-default);
        padding: 0.75rem 1rem;
        font-variant-numeric: tabular-nums;
    }
    .phone > input::placeholder { color: var(--text-muted); }
    /* the box shows the focus ring, so the parts inside don't draw their own */
    .phone > input:focus { outline: none; }
    @media (prefers-reduced-motion: reduce) {
        .phone, .shown > i { transition: none; }
    }
</style>
