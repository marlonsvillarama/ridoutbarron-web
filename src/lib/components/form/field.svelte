<script>
    import FieldSelect from "./field-select.svelte";
    import PhoneInput from "./phone-input.svelte";

    let {
        items = [],
        label = 'Text',
        hint = '',
        max = 80,
        name = 'fld-text',
        placeholder = '',
        required = false,
        type = 'text',
        autocomplete = undefined,
        inputmode = undefined,
        error = '',
        value = $bindable(''),
        /** type="phone" only: the ISO country code for the number (Canada unless the visitor changes it) */
        country = $bindable('CA'),
        onblur = undefined,
        oninput = undefined
    } = $props();

    /* type="phone": the country-aware input, so the form can ask it for the international number. */
    let phoneInput = $state();
    export function phone() { return phoneInput; }

    let describedBy = $derived(
        [hint ? `${name}-hint` : '', error ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined
    );
</script>

<div class="field" class:invalid={!!error}>
    <label for={name}>
        {label}
        {#if !required}<span class="optional">(optional)</span>{/if}
    </label>

    {#if hint}
        <span class="hint" id="{name}-hint">{hint}</span>
    {/if}

    {#if type === 'select'}
        <FieldSelect id={name} bind:value {items} {required} {placeholder}
            invalid={!!error} describedby={describedBy} {onblur} onchange={oninput} />
    {:else if type === 'phone'}
        <PhoneInput bind:this={phoneInput} id={name} bind:value bind:country
            invalid={!!error} describedby={describedBy} {onblur} {oninput} />
    {:else if type === 'textarea'}
        <textarea {name} id={name} bind:value {required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            {onblur} {oninput}></textarea>
    {:else}
        <input {type} {name} id={name} maxlength={max} {placeholder} {autocomplete} {inputmode} {required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            bind:value {onblur} {oninput} />
    {/if}

    {#if error}
        <span class="error" id="{name}-error">
            <i class="ph ph-warning-circle" aria-hidden="true"></i>
            {error}
        </span>
    {/if}
</div>

<style>
    .field {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
        width: 100%;
    }
    .field > label {
        font-weight: 500;
        color: var(--darkest);
    }
    .field > label > .optional {
        font-weight: 400;
        color: var(--text-muted);
        margin-left: 0.25rem;
    }
    .field > .hint {
        font-size: 0.875rem;
        color: var(--text-muted);
        margin-top: -0.125rem;
    }
    .field > input,
    .field > textarea {
        background-color: var(--off-white);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.25rem;
        color: var(--darkest);
        font: 400 1rem var(--font-default);
        padding: 0.75rem 1rem;
        width: 100%;
        transition: border-color 150ms ease;
    }
    .field > input::placeholder,
    .field > textarea::placeholder {
        color: var(--text-muted);
    }
    .field > input:hover,
    .field > textarea:hover {
        border-color: var(--accent);
    }
    .field > input:focus-visible,
    .field > textarea:focus-visible {
        outline: 2px solid var(--focus);
        outline-offset: 2px;
        border-color: var(--accent-darker);
    }
    .field.invalid > input,
    .field.invalid > textarea {
        border-color: var(--error);
    }
    .field > textarea {
        min-height: 9rem;
        resize: vertical;
        line-height: 1.5;
    }
    .field > .error {
        display: flex;
        align-items: flex-start;
        gap: 0.375rem;
        color: var(--error);
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.4;
    }
    .field > .error > i {
        font-size: 1.05rem;
        margin-top: 0.05rem;
    }
</style>
