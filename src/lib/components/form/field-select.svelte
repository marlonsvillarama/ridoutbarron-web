<script>
// @ts-nocheck

    /* Native <select>, styled. Keyboard, screen reader and mobile pickers come for free. */
    let {
        id = 'fld-select',
        items = [],
        placeholder = 'Select an option',
        required = false,
        invalid = false,
        describedby = undefined,
        value = $bindable(),
        onblur,
        onchange
    } = $props();
</script>

<div class="select-container" class:invalid>
    <select name={id} {id} bind:value {required}
        class:placeholder={!value}
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedby}
        {onblur} {onchange}
    >
        <option value="" disabled>{placeholder}</option>
        {#each items as item}
            <option value={item.value}>{item.label}</option>
        {/each}
    </select>
    <i class="ph ph-caret-down" aria-hidden="true"></i>
</div>

<style>
    .select-container {
        position: relative;
        width: 100%;
    }
    .select-container > select {
        appearance: none;
        background-color: var(--off-white);
        border: 1px solid var(--accent-lighter);
        border-radius: 0.25rem;
        color: var(--darkest);
        cursor: pointer;
        font: 400 1rem var(--font-default);
        padding: 0.75rem 2.75rem 0.75rem 1rem;
        width: 100%;
        transition: border-color 150ms ease;
    }
    .select-container > select.placeholder {
        color: var(--text-muted);
    }
    .select-container > select option {
        color: var(--darkest);
    }
    .select-container > select:hover {
        border-color: var(--accent);
    }
    .select-container > select:focus-visible {
        outline: 2px solid var(--focus);
        outline-offset: 2px;
        border-color: var(--accent-darker);
    }
    .select-container.invalid > select {
        border-color: var(--error);
    }
    .select-container > i {
        position: absolute;
        right: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--accent-darker);
        pointer-events: none;
    }
</style>
