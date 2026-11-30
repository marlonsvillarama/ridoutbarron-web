<script>
    let scrollY = $state(0);
</script>

<svelte:window bind:scrollY />

<a href="/" class={[ 'logo', scrollY > 50 ? 'light' : '' ]} aria-label="Ridout Barron, home">
    <span>ridout barron</span>
</a>

<style>
    .logo {
        /* color: var(--darkest); */
        color: var(--white);
        font: 400 clamp(1.5rem, 3vw, 2rem) var(--font-default);
        letter-spacing: -0.5px;
        position: relative;
        text-decoration: none;
    }
    .logo.light {
        color: var(--white);
    }
    @media (min-width: 60rem) {
        .logo {
            color: var(--white);
        }
        /* .logo.light {
            color: var(--white);
        } */
    }
    .logo::before {
        content: "";
        position: absolute;
        width: clamp(0.625rem, 3vw, 0.875rem);
        height: 3px;
        background-color: var(--accent);
        top: 0;
        left: clamp(1px, 3vw, 0.375rem);
    }
</style>
