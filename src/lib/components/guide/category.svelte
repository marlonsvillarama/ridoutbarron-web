<script>
    let {
        link = '/',
        name = 'Category',
        count = 0,
        full = false
    } = $props();
    // console.log('single category data', );
</script>

<a class={[ "category-item", full ? 'full' : '' ]} href={link}>
    <span class="title">{name}</span>
    <!-- <span class="count">{count} article{count !== 1 ? 's' : ''} <i class="ph ph-arrow-square-out"></i></span> -->
</a>

<style>
    .category-item {
        background-color: var(--white);
        border: 1px solid var(--accent-lighter);
        border-radius: 3rem;
        cursor: pointer;
        padding: 0.625rem 1.25rem;
        text-decoration: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: background-color 150ms ease, border-color 150ms ease;
    }
    .category-item.full {
        width: 100%;
        border-radius: 0.5rem;
    }
    /* @media (min-width: 40rem) {
        .category-item {}
    } */
    .category-item:hover {
        background-color: var(--accent-very-light);
        border-color: var(--accent-ink);
    }
    .category-item > .title {
        font-size: 1rem;
        font-weight: 500;
        color: var(--accent-ink-hover);
    }
    /* .category-item > .count {
        font-size: 0.875rem;
        color: var(--darkest);
        opacity: 0.7;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    } */
</style>