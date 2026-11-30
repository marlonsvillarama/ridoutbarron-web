<script>
// @ts-nocheck
    import Listbox from "./listbox.svelte";

    /*
     * A dropdown field in the site's own style (listbox.svelte), in place of the browser's list.
     * The field's <label for> points at the trigger button, which names it for screen readers.
     */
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

<Listbox {id} {items} {placeholder} {invalid} {describedby} bind:value
    listLabel={placeholder} {onblur} onchange={() => onchange?.()} />
